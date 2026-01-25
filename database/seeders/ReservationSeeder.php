<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Ramsey\Uuid\Uuid;
use App\Models\Item;
use App\Models\User;

class ReservationSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $user = User::where('email', 'user@example.com')->first() ?? User::first();
        $items = Item::whereIn('name', [
            'Tenda Dome 4 Orang Eiger',
            'Tenda Ultralight 2P Consina',
            'Tenda Family 6P The North Face',
            'Carrier 60L Deuter',
            'Backpack 45L Osprey',
        ])->get()->keyBy('name');

        DB::table('reservations')->insert([
            ['uuid' => Uuid::uuid7(), 'item_id' => $items['Tenda Dome 4 Orang Eiger']->id, 'user_id' => $user->id, 'rental_id' => null, 'start_at' => now()->addDays(1), 'end_at' => now()->addDays(4), 'quantity' => 1, 'quantity_confirmed' => 0, 'status' => 'pending', 'notes' => 'Tenda untuk family gathering', 'created_at' => now(), 'updated_at' => now()],
            ['uuid' => Uuid::uuid7(), 'item_id' => $items['Tenda Ultralight 2P Consina']->id, 'user_id' => $user->id, 'rental_id' => null, 'start_at' => now()->addDays(3), 'end_at' => now()->addDays(6), 'quantity' => 2, 'quantity_confirmed' => 0, 'status' => 'pending', 'notes' => 'Backpack untuk hiking trip', 'created_at' => now(), 'updated_at' => now()],
            ['uuid' => Uuid::uuid7(), 'item_id' => $items['Tenda Family 6P The North Face']->id, 'user_id' => $user->id, 'rental_id' => null, 'start_at' => now()->addDays(5), 'end_at' => now()->addDays(8), 'quantity' => 1, 'quantity_confirmed' => 0, 'status' => 'confirmed', 'notes' => 'Sleeping bag untuk camping keluarga', 'created_at' => now(), 'updated_at' => now()],
            ['uuid' => Uuid::uuid7(), 'item_id' => $items['Carrier 60L Deuter']->id, 'user_id' => $user->id, 'rental_id' => null, 'start_at' => now()->addDays(7), 'end_at' => now()->addDays(10), 'quantity' => 1, 'quantity_confirmed' => 1, 'status' => 'confirmed', 'notes' => 'Cooking set untuk outdoor gathering', 'created_at' => now(), 'updated_at' => now()],
            ['uuid' => Uuid::uuid7(), 'item_id' => $items['Backpack 45L Osprey']->id, 'user_id' => $user->id, 'rental_id' => null, 'start_at' => now()->addDays(10), 'end_at' => now()->addDays(12), 'quantity' => 1, 'quantity_confirmed' => 0, 'status' => 'cancelled', 'notes' => 'Dibatalkan karena jadwal berubah', 'created_at' => now(), 'updated_at' => now()],
        ]);
    }
}
