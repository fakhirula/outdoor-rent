<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\BankAccount;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class BankAccountController extends Controller
{
    /**
     * Display a listing of bank accounts (admin only).
     */
    public function index(Request $request)
    {
        $query = BankAccount::orderBy('bank_name');

        if ($request->has('status')) {
            $query->where('is_active', $request->status === 'active');
        }

        return response()->json($query->paginate(15));
    }

    /**
     * Store a newly created bank account (admin only).
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'bank_name' => 'required|string|max:255',
            'account_number' => 'required|string|unique:bank_accounts',
            'account_holder' => 'required|string|max:255',
            'branch' => 'nullable|string|max:255',
            'is_active' => 'nullable|boolean',
            'notes' => 'nullable|string',
        ]);

        $bankAccount = BankAccount::create($validated);

        return response()->json($bankAccount, 201);
    }

    /**
     * Display the specified bank account.
     */
    public function show(BankAccount $bankAccount)
    {
        return response()->json($bankAccount);
    }

    /**
     * Update the specified bank account (admin only).
     */
    public function update(Request $request, BankAccount $bankAccount)
    {
        $validated = $request->validate([
            'bank_name' => 'nullable|string|max:255',
            'account_number' => ['nullable', 'string', Rule::unique('bank_accounts')->ignore($bankAccount->id)],
            'account_holder' => 'nullable|string|max:255',
            'branch' => 'nullable|string|max:255',
            'is_active' => 'nullable|boolean',
            'notes' => 'nullable|string',
        ]);

        $bankAccount->update(array_filter($validated));

        return response()->json($bankAccount);
    }

    /**
     * Remove the specified bank account (soft delete).
     */
    public function destroy(BankAccount $bankAccount)
    {
        $bankAccount->delete();

        return response()->json(['message' => 'Bank account deleted successfully']);
    }

    /**
     * Toggle bank account active status.
     */
    public function toggleStatus(BankAccount $bankAccount)
    {
        $bankAccount->update(['is_active' => !$bankAccount->is_active]);

        return response()->json($bankAccount);
    }
}
