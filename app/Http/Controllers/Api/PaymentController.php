<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Payment;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Storage;
use App\Models\Rental;
use App\Models\BankAccount;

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
            'proof_of_payment' => 'nullable|file|mimes:jpg,jpeg,png',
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
}
