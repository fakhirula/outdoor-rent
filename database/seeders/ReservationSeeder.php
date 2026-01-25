<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Ramsey\Uuid\Uuid;

class ReservationSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::table('reservations')->insert([
            ['uuid' => Uuid::uuid7(), 'item_id' => 1, 'user_id' => 1, 'rental_id' => null, 'start_at' => now()->addDays(1), 'end_at' => now()->addDays(4), 'quantity' => 1, 'quantity_confirmed' => 0, 'status' => 'pending', 'notes' => 'Tenda untuk family gathering', 'created_at' => now(), 'updated_at' => now()],
            ['uuid' => Uuid::uuid7(), 'item_id' => 2, 'user_id' => 1, 'rental_id' => null, 'start_at' => now()->addDays(3), 'end_at' => now()->addDays(6), 'quantity' => 2, 'quantity_confirmed' => 0, 'status' => 'pending', 'notes' => 'Backpack untuk hiking trip', 'created_at' => now(), 'updated_at' => now()],
            ['uuid' => Uuid::uuid7(), 'item_id' => 3, 'user_id' => 1, 'rental_id' => null, 'start_at' => now()->addDays(5), 'end_at' => now()->addDays(8), 'quantity' => 1, 'quantity_confirmed' => 0, 'status' => 'confirmed', 'notes' => 'Sleeping bag untuk camping keluarga', 'created_at' => now(), 'updated_at' => now()],
            ['uuid' => Uuid::uuid7(), 'item_id' => 4, 'user_id' => 1, 'rental_id' => null, 'start_at' => now()->addDays(7), 'end_at' => now()->addDays(10), 'quantity' => 1, 'quantity_confirmed' => 1, 'status' => 'confirmed', 'notes' => 'Cooking set untuk outdoor gathering', 'created_at' => now(), 'updated_at' => now()],
            ['uuid' => Uuid::uuid7(), 'item_id' => 5, 'user_id' => 1, 'rental_id' => null, 'start_at' => now()->addDays(10), 'end_at' => now()->addDays(12), 'quantity' => 1, 'quantity_confirmed' => 0, 'status' => 'cancelled', 'notes' => 'Dibatalkan karena jadwal berubah', 'created_at' => now(), 'updated_at' => now()],
        ]);
    }
}
