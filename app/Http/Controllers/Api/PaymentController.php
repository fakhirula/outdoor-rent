<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Payment;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Storage;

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

    public function store(Request $request)
    {
        $request->validate([
            'rental_id' => 'required|exists:rentals,id',
            'bank_account_id' => 'nullable|exists:bank_accounts,id',
            'method' => 'required|string',
            'amount_paid' => 'required|numeric',
            'proof_of_payment' => 'nullable|file|mimes:jpg,jpeg,png',
            'payment_reference' => 'nullable|string',
        ]);

        $rental = $request->user()->rentals()->findOrFail($request->rental_id);

        $filePath = null;
        if ($request->hasFile('proof_of_payment')) {
            $file = $request->file('proof_of_payment');
            $filePath = $file->store('proofs', 'public');
        }

        $payment = Payment::create([
            'rental_id' => $rental->id,
            'bank_account_id' => $request->bank_account_id,
            'method' => $request->method,
            'amount_paid' => $request->amount_paid,
            'payment_reference' => $request->payment_reference,
            'proof_of_payment' => $filePath,
            'status' => 'pending',
        ]);

        return response()->json(['success' => true, 'data' => $payment]);
    }
}
