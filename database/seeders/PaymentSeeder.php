<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Ramsey\Uuid\Uuid;
use App\Models\Rental;
use App\Models\BankAccount;

class PaymentSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $rentals = Rental::whereIn('rental_code', [
            'RENT001','RENT002','RENT003','RENT004','RENT005',
            'RENT006','RENT007','RENT008','RENT009','RENT010',
            'RENT011','RENT012','RENT013','RENT014','RENT015',
        ])->get()->keyBy('rental_code');

        $banks = BankAccount::whereIn('bank_name', ['BCA','Mandiri','BRI','BNI'])->get()->keyBy('bank_name');

        DB::table('payments')->insert([
            ['rental_id' => $rentals['RENT001']->id, 'bank_account_id' => $banks['BCA']->id, 'uuid' => Uuid::uuid7(), 'method' => 'bank_transfer', 'amount_paid' => 265000, 'proof_of_payment' => 'proofs/transfer001.jpg', 'payment_reference' => 'TRX001', 'paid_at' => now()->subDays(5), 'status' => 'confirmed', 'created_at' => now()->subDays(5), 'updated_at' => now()->subDays(5)],
            ['rental_id' => $rentals['RENT002']->id, 'bank_account_id' => $banks['Mandiri']->id, 'uuid' => Uuid::uuid7(), 'method' => 'bank_transfer', 'amount_paid' => 120000, 'proof_of_payment' => 'proofs/transfer002.jpg', 'payment_reference' => 'TRX002', 'paid_at' => now()->subDays(3), 'status' => 'confirmed', 'created_at' => now()->subDays(3), 'updated_at' => now()->subDays(3)],
            ['rental_id' => $rentals['RENT003']->id, 'bank_account_id' => $banks['BRI']->id, 'uuid' => Uuid::uuid7(), 'method' => 'qris', 'amount_paid' => 25000, 'proof_of_payment' => 'proofs/qris003.jpg', 'payment_reference' => 'QRIS003', 'paid_at' => now()->subDays(7), 'status' => 'confirmed', 'created_at' => now()->subDays(7), 'updated_at' => now()->subDays(7)],
            ['rental_id' => $rentals['RENT004']->id, 'bank_account_id' => $banks['BNI']->id, 'uuid' => Uuid::uuid7(), 'method' => 'bank_transfer', 'amount_paid' => 377000, 'proof_of_payment' => 'proofs/transfer004.jpg', 'payment_reference' => 'TRX004', 'paid_at' => now()->subDays(2), 'status' => 'confirmed', 'created_at' => now()->subDays(2), 'updated_at' => now()->subDays(2)],
            ['rental_id' => $rentals['RENT005']->id, 'bank_account_id' => $banks['BCA']->id, 'uuid' => Uuid::uuid7(), 'method' => 'bank_transfer', 'amount_paid' => 120000, 'proof_of_payment' => 'proofs/transfer005.jpg', 'payment_reference' => 'TRX005', 'paid_at' => now()->subDays(10), 'status' => 'confirmed', 'created_at' => now()->subDays(10), 'updated_at' => now()->subDays(10)],
            ['rental_id' => $rentals['RENT005']->id, 'bank_account_id' => $banks['BCA']->id, 'uuid' => Uuid::uuid7(), 'method' => 'cash', 'amount_paid' => 12000, 'proof_of_payment' => null, 'payment_reference' => null, 'paid_at' => now()->subDays(7), 'status' => 'confirmed', 'created_at' => now()->subDays(7), 'updated_at' => now()->subDays(7)],
            ['rental_id' => $rentals['RENT006']->id, 'bank_account_id' => $banks['Mandiri']->id, 'uuid' => Uuid::uuid7(), 'method' => 'bank_transfer', 'amount_paid' => 92500, 'proof_of_payment' => 'proofs/transfer006.jpg', 'payment_reference' => 'TRX006', 'paid_at' => now()->subDays(1), 'status' => 'confirmed', 'created_at' => now()->subDays(1), 'updated_at' => now()->subDays(1)],
            ['rental_id' => $rentals['RENT007']->id, 'bank_account_id' => $banks['BCA']->id, 'uuid' => Uuid::uuid7(), 'method' => 'bank_transfer', 'amount_paid' => 0, 'proof_of_payment' => null, 'payment_reference' => null, 'paid_at' => null, 'status' => 'pending', 'created_at' => now(), 'updated_at' => now()],
            ['rental_id' => $rentals['RENT008']->id, 'bank_account_id' => $banks['BRI']->id, 'uuid' => Uuid::uuid7(), 'method' => 'qris', 'amount_paid' => 135000, 'proof_of_payment' => 'proofs/qris008.jpg', 'payment_reference' => 'QRIS008', 'paid_at' => now()->subDays(15), 'status' => 'confirmed', 'created_at' => now()->subDays(15), 'updated_at' => now()->subDays(15)],
            ['rental_id' => $rentals['RENT009']->id, 'bank_account_id' => $banks['BNI']->id, 'uuid' => Uuid::uuid7(), 'method' => 'bank_transfer', 'amount_paid' => 213000, 'proof_of_payment' => 'proofs/transfer009.jpg', 'payment_reference' => 'TRX009', 'paid_at' => now()->subDays(4), 'status' => 'confirmed', 'created_at' => now()->subDays(4), 'updated_at' => now()->subDays(4)],
            ['rental_id' => $rentals['RENT010']->id, 'bank_account_id' => $banks['Mandiri']->id, 'uuid' => Uuid::uuid7(), 'method' => 'bank_transfer', 'amount_paid' => 90000, 'proof_of_payment' => 'proofs/transfer010.jpg', 'payment_reference' => 'TRX010', 'paid_at' => now()->subDays(20), 'status' => 'confirmed', 'created_at' => now()->subDays(20), 'updated_at' => now()->subDays(20)],
            ['rental_id' => $rentals['RENT010']->id, 'bank_account_id' => $banks['Mandiri']->id, 'uuid' => Uuid::uuid7(), 'method' => 'cash', 'amount_paid' => 38000, 'proof_of_payment' => null, 'payment_reference' => null, 'paid_at' => now()->subDays(15), 'status' => 'confirmed', 'created_at' => now()->subDays(15), 'updated_at' => now()->subDays(15)],
            ['rental_id' => $rentals['RENT011']->id, 'bank_account_id' => $banks['BRI']->id, 'uuid' => Uuid::uuid7(), 'method' => 'bank_transfer', 'amount_paid' => 360000, 'proof_of_payment' => 'proofs/transfer011.jpg', 'payment_reference' => 'TRX011', 'paid_at' => now()->subDays(8), 'status' => 'confirmed', 'created_at' => now()->subDays(8), 'updated_at' => now()->subDays(8)],
            ['rental_id' => $rentals['RENT012']->id, 'bank_account_id' => $banks['BNI']->id, 'uuid' => Uuid::uuid7(), 'method' => 'qris', 'amount_paid' => 54000, 'proof_of_payment' => 'proofs/qris012.jpg', 'payment_reference' => 'QRIS012', 'paid_at' => now()->subDays(6), 'status' => 'confirmed', 'created_at' => now()->subDays(6), 'updated_at' => now()->subDays(6)],
            ['rental_id' => $rentals['RENT013']->id, 'bank_account_id' => $banks['BCA']->id, 'uuid' => Uuid::uuid7(), 'method' => 'bank_transfer', 'amount_paid' => 140000, 'proof_of_payment' => 'proofs/transfer013.jpg', 'payment_reference' => 'TRX013', 'paid_at' => now()->subHours(12), 'status' => 'confirmed', 'created_at' => now()->subHours(12), 'updated_at' => now()->subHours(12)],
            ['rental_id' => $rentals['RENT014']->id, 'bank_account_id' => $banks['Mandiri']->id, 'uuid' => Uuid::uuid7(), 'method' => 'bank_transfer', 'amount_paid' => 90000, 'proof_of_payment' => 'proofs/transfer014.jpg', 'payment_reference' => 'TRX014', 'paid_at' => now()->subDays(12), 'status' => 'confirmed', 'created_at' => now()->subDays(12), 'updated_at' => now()->subDays(12)],
            ['rental_id' => $rentals['RENT015']->id, 'bank_account_id' => $banks['BRI']->id, 'uuid' => Uuid::uuid7(), 'method' => 'bank_transfer', 'amount_paid' => 500000, 'proof_of_payment' => 'proofs/transfer015.jpg', 'payment_reference' => 'TRX015', 'paid_at' => now()->subDays(9), 'status' => 'confirmed', 'created_at' => now()->subDays(9), 'updated_at' => now()->subDays(9)],
        ]);
    }
}
