<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Payment;
use App\Models\Rental;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\DB;
use App\Models\BankAccount;
use App\Models\InventoryMovement;
use App\Models\Reservation;
use Carbon\Carbon;
use Illuminate\Validation\ValidationException;

class PaymentController extends Controller
{
    public function index(Request $request)
    {
        $payments = Payment::with(['rental', 'bankAccount'])
            ->whereHas('rental', fn($q) => $q->where('user_id', $request->user()->id))
            ->latest()
            ->get();

        return response()->json(['success' => true, 'data' => $payments]);
    }

    public function show($id, Request $request)
    {
        $payment = Payment::with(['rental', 'bankAccount'])
            ->whereHas('rental', fn($q) => $q->where('user_id', $request->user()->id))
            ->findOrFail($id);

        return response()->json(['success' => true, 'data' => $payment]);
    }

    public function showByUuid(string $uuid, Request $request)
    {
        $payment = Payment::with(['rental', 'bankAccount'])
            ->whereHas('rental', fn($q) => $q->where('user_id', $request->user()->id))
            ->where('uuid', $uuid)
            ->firstOrFail();

        return response()->json(['success' => true, 'data' => $payment]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'rental_id' => 'required_without:rental_uuid|exists:rentals,id',
            'rental_uuid' => 'required_without:rental_id|string',
            'bank_account_id' => 'nullable|required_without:bank_account_uuid|exists:bank_accounts,id',
            'bank_account_uuid' => 'nullable|required_without:bank_account_id|string',
            'method' => 'required|string',
            'amount_paid' => 'required|numeric',
            'proof_of_payment' => 'file|mimes:jpg,jpeg,png|max:1028',
            'payment_reference' => 'nullable|string',
        ]);

        $rental = null;
        if ($request->filled('rental_id')) {
            $rental = $request->user()->rentals()->findOrFail($request->rental_id);
        } else {
            $rental = $request->user()->rentals()->where('uuid', $request->rental_uuid)->firstOrFail();
        }

        $filePath = null;
        if ($request->hasFile('proof_of_payment')) {
            $file = $request->file('proof_of_payment');
            $filePath = $file->store('proofs', 'public');
        }

        $bankAccountId = $request->bank_account_id;
        if (!$bankAccountId && $request->filled('bank_account_uuid')) {
            $bankAccountId = BankAccount::where('uuid', $request->bank_account_uuid)->value('id');
        }

        $payment = Payment::create([
            'rental_id' => $rental->id,
            'bank_account_id' => $bankAccountId,
            'method' => $request->method,
            'amount_paid' => $request->amount_paid,
            'payment_reference' => $request->payment_reference,
            'proof_of_payment' => $filePath,
            'status' => 'pending',
        ]);

        return response()->json(['success' => true, 'data' => $payment]);
    }

    /**
     * Confirm payment dan trigger rental confirmation
     * Hanya bisa dijalankan oleh admin
     */
    public function confirmPayment(string $uuid, Request $request)
    {
        // Check if user is admin
        if ($request->user()->role !== 'admin') {
            throw ValidationException::withMessages([
                'authorization' => 'Hanya admin yang dapat mengkonfirmasi pembayaran.',
            ]);
        }

        return DB::transaction(function () use ($uuid, $request) {
            $payment = Payment::where('uuid', $uuid)->firstOrFail();

            if ($payment->status !== 'pending') {
                throw ValidationException::withMessages([
                    'payment' => 'Pembayaran sudah diproses sebelumnya.',
                ]);
            }

            // Update payment status
            $payment->update([
                'status' => 'confirmed',
                'paid_at' => now(),
            ]);

            // Get the rental
            $rental = $payment->rental;

            // STEP 1: Update rental status menjadi 'confirmed'
            $rental->update(['status' => 'confirmed']);

            // STEP 2: Deduct inventory untuk setiap item dalam rental
            $rentalStart = Carbon::parse($rental->rental_date);
            $rentalEnd = Carbon::parse($rental->return_due_date);

            foreach ($rental->rentalItems as $rentalItem) {
                $item = $rentalItem->item;
                $quantity = $rentalItem->quantity;

                // Deduct quantity_available
                $item->decrement('quantity_available', $quantity);

                // Log inventory movement
                InventoryMovement::create([
                    'item_id' => $item->id,
                    'type' => 'out',
                    'quantity' => $quantity,
                    'notes' => "Rental dikonfirmasi (payment confirmed): {$rental->rental_code}",
                ]);

                // Create/Update reservation untuk anti-overlap
                Reservation::firstOrCreate(
                    [
                        'item_id' => $item->id,
                        'rental_id' => $rental->id,
                    ],
                    [
                        'user_id' => $rental->user_id,
                        'reservation_date' => $rental->rental_date,
                        'notes' => "Rental {$rental->rental_code}",
                        'status' => 'confirmed',
                    ]
                );
            }

            return response()->json([
                'success' => true,
                'message' => 'Pembayaran berhasil dikonfirmasi. Rental dan inventory sudah diupdate.',
                'data' => $payment->load('rental', 'bankAccount')
            ]);
        });
    }

    /**
     * Reject payment
     * Hanya bisa dijalankan oleh admin
     */
    public function rejectPayment(string $uuid, Request $request)
    {
        // Check if user is admin
        if ($request->user()->role !== 'admin') {
            throw ValidationException::withMessages([
                'authorization' => 'Hanya admin yang dapat menolak pembayaran.',
            ]);
        }

        $payment = Payment::where('uuid', $uuid)->firstOrFail();

        if ($payment->status !== 'pending') {
            throw ValidationException::withMessages([
                'payment' => 'Pembayaran sudah diproses sebelumnya.',
            ]);
        }

        $payment->update(['status' => 'rejected']);

        // Optionally: delete rental if payment rejected
        // $payment->rental->delete();

        return response()->json([
            'success' => true,
            'message' => 'Pembayaran berhasil ditolak.',
            'data' => $payment->load('rental', 'bankAccount')
        ]);
    }
}
