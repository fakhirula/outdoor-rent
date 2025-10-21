<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class RentalSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::table('rentals')->insert([
            ['id' => 1, 'user_id' => 1, 'rental_code' => 'RENT001', 'rental_date' => now(), 'return_due_date' => now()->addDays(3), 'return_actual_date' => null, 'discount_total' => 10000, 'grand_total' => 160000, 'status' => 'confirmed', 'total_price' => 170000, 'payment_status' => 'paid', 'notes' => 'Test rental 1', 'created_at' => now(), 'updated_at' => now()],
            ['id' => 2, 'user_id' => 1, 'rental_code' => 'RENT002', 'rental_date' => now(), 'return_due_date' => now()->addDays(2), 'return_actual_date' => null, 'discount_total' => 0, 'grand_total' => 60000, 'status' => 'pending', 'total_price' => 60000, 'payment_status' => 'unpaid', 'notes' => 'Test rental 2', 'created_at' => now(), 'updated_at' => now()],
            ['id' => 3, 'user_id' => 1, 'rental_code' => 'RENT003', 'rental_date' => now(), 'return_due_date' => now()->addDays(1), 'return_actual_date' => now(), 'discount_total' => 5000, 'grand_total' => 25000, 'status' => 'returned', 'total_price' => 30000, 'payment_status' => 'paid', 'notes' => 'Test rental 3', 'created_at' => now(), 'updated_at' => now()],
        ]);
    }
}
