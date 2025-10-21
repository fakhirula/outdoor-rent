<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class PaymentSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::table('payments')->insert([
            ['rental_id' => 1, 'bank_account_id' => 1, 'method' => 'bank_transfer', 'amount_paid' => 160000, 'proof_of_payment' => 'proofs/transfer1.jpg', 'payment_reference' => 'TRX001', 'paid_at' => now(), 'status' => 'confirmed', 'created_at' => now(), 'updated_at' => now()],
            ['rental_id' => 2, 'bank_account_id' => 2, 'method' => 'qris', 'amount_paid' => 60000, 'proof_of_payment' => null, 'payment_reference' => null, 'paid_at' => null, 'status' => 'pending', 'created_at' => now(), 'updated_at' => now()],
            ['rental_id' => 3, 'bank_account_id' => 3, 'method' => 'bank_transfer', 'amount_paid' => 25000, 'proof_of_payment' => 'proofs/transfer3.jpg', 'payment_reference' => 'TRX003', 'paid_at' => now(), 'status' => 'confirmed', 'created_at' => now(), 'updated_at' => now()],
        ]);
    }
}
