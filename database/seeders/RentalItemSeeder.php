<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Ramsey\Uuid\Uuid;
use App\Models\Rental;
use App\Models\Item;

class RentalItemSeeder extends Seeder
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

        $items = Item::whereIn('name', [
            'Tenda Dome 4 Orang Eiger',
            'Carrier 60L Deuter',
            'Kompor Portable Arei',
            'Sleeping Bag Deuter -10°C',
            'Backpack 45L Osprey',
            'Tenda Ultralight 2P Consina',
            'Tenda Family 6P The North Face',
            'Nesting Cook Set Eiger',
            'Daypack 25L Osprey',
            'Headlamp LED Eiger',
            'Sleeping Pad The North Face',
            'Lantern Camping Consina',
        ])->get()->keyBy('name');

        DB::table('rental_items')->insert([
            // RENT001
            ['rental_id' => $rentals['RENT001']->id, 'item_id' => $items['Tenda Dome 4 Orang Eiger']->id, 'uuid' => Uuid::uuid7(), 'quantity' => 1, 'price_per_day' => 75000, 'total_price' => 225000, 'condition_out' => 'good', 'condition_in' => null, 'condition_notes' => 'Sedang dipinjam', 'created_at' => now()->subDays(5), 'updated_at' => now()],

            // RENT002
            ['rental_id' => $rentals['RENT002']->id, 'item_id' => $items['Carrier 60L Deuter']->id, 'uuid' => Uuid::uuid7(), 'quantity' => 1, 'price_per_day' => 50000, 'total_price' => 100000, 'condition_out' => 'good', 'condition_in' => null, 'condition_notes' => 'Sedang digunakan', 'created_at' => now()->subDays(3), 'updated_at' => now()],

            // RENT003
            ['rental_id' => $rentals['RENT003']->id, 'item_id' => $items['Kompor Portable Arei']->id, 'uuid' => Uuid::uuid7(), 'quantity' => 1, 'price_per_day' => 30000, 'total_price' => 30000, 'condition_out' => 'good', 'condition_in' => 'good', 'condition_notes' => 'Dikembalikan dalam kondisi bersih', 'created_at' => now()->subDays(7), 'updated_at' => now()->subDays(6)],

            // RENT004
            ['rental_id' => $rentals['RENT004']->id, 'item_id' => $items['Tenda Dome 4 Orang Eiger']->id, 'uuid' => Uuid::uuid7(), 'quantity' => 1, 'price_per_day' => 75000, 'total_price' => 525000, 'condition_out' => 'good', 'condition_in' => null, 'condition_notes' => 'Tenda dome', 'created_at' => now()->subDays(2), 'updated_at' => now()],
            ['rental_id' => $rentals['RENT004']->id, 'item_id' => $items['Sleeping Bag Deuter -10°C']->id, 'uuid' => Uuid::uuid7(), 'quantity' => 2, 'price_per_day' => 60000, 'total_price' => 840000, 'condition_out' => 'good', 'condition_in' => null, 'condition_notes' => 'Sleeping bag untuk 2 orang', 'created_at' => now()->subDays(2), 'updated_at' => now()],

            // RENT005
            ['rental_id' => $rentals['RENT005']->id, 'item_id' => $items['Backpack 45L Osprey']->id, 'uuid' => Uuid::uuid7(), 'quantity' => 1, 'price_per_day' => 45000, 'total_price' => 90000, 'condition_out' => 'good', 'condition_in' => 'good', 'condition_notes' => 'Terlambat 1 hari, kondisi baik', 'created_at' => now()->subDays(10), 'updated_at' => now()->subDays(7)],

            // RENT006
            ['rental_id' => $rentals['RENT006']->id, 'item_id' => $items['Tenda Ultralight 2P Consina']->id, 'uuid' => Uuid::uuid7(), 'quantity' => 1, 'price_per_day' => 65000, 'total_price' => 130000, 'condition_out' => 'good', 'condition_in' => null, 'condition_notes' => 'Tenda ultralight', 'created_at' => now()->subDays(1), 'updated_at' => now()],

            // RENT007
            ['rental_id' => $rentals['RENT007']->id, 'item_id' => $items['Tenda Family 6P The North Face']->id, 'uuid' => Uuid::uuid7(), 'quantity' => 1, 'price_per_day' => 120000, 'total_price' => 480000, 'condition_out' => 'pending', 'condition_in' => null, 'condition_notes' => 'Menunggu konfirmasi pembayaran', 'created_at' => now(), 'updated_at' => now()],

            // RENT008
            ['rental_id' => $rentals['RENT008']->id, 'item_id' => $items['Cooking Set Consina']->id ?? $items['Nesting Cook Set Eiger']->id, 'uuid' => Uuid::uuid7(), 'quantity' => 1, 'price_per_day' => 40000, 'total_price' => 120000, 'condition_out' => 'good', 'condition_in' => 'good', 'condition_notes' => 'Cooking set dikembalikan lengkap', 'created_at' => now()->subDays(15), 'updated_at' => now()->subDays(12)],

            // RENT009
            ['rental_id' => $rentals['RENT009']->id, 'item_id' => $items['Carrier 60L Deuter']->id, 'uuid' => Uuid::uuid7(), 'quantity' => 1, 'price_per_day' => 50000, 'total_price' => 300000, 'condition_out' => 'good', 'condition_in' => null, 'condition_notes' => 'Carrier 60L', 'created_at' => now()->subDays(4), 'updated_at' => now()],
            ['rental_id' => $rentals['RENT009']->id, 'item_id' => $items['Headlamp LED Eiger']->id, 'uuid' => Uuid::uuid7(), 'quantity' => 2, 'price_per_day' => 20000, 'total_price' => 240000, 'condition_out' => 'good', 'condition_in' => null, 'condition_notes' => 'Headlamp LED x2', 'created_at' => now()->subDays(4), 'updated_at' => now()],

            // RENT010
            ['rental_id' => $rentals['RENT010']->id, 'item_id' => $items['Sleeping Pad The North Face']->id, 'uuid' => Uuid::uuid7(), 'quantity' => 1, 'price_per_day' => 25000, 'total_price' => 75000, 'condition_out' => 'good', 'condition_in' => 'damaged', 'condition_notes' => 'Sleeping pad bocor kecil', 'created_at' => now()->subDays(20), 'updated_at' => now()->subDays(15)],

            // RENT011
            ['rental_id' => $rentals['RENT011']->id, 'item_id' => $items['Tenda Family 6P The North Face']->id, 'uuid' => Uuid::uuid7(), 'quantity' => 1, 'price_per_day' => 120000, 'total_price' => 1200000, 'condition_out' => 'good', 'condition_in' => null, 'condition_notes' => 'Tenda family besar', 'created_at' => now()->subDays(8), 'updated_at' => now()],

            // RENT012
            ['rental_id' => $rentals['RENT012']->id, 'item_id' => $items['Nesting Cook Set Eiger']->id, 'uuid' => Uuid::uuid7(), 'quantity' => 1, 'price_per_day' => 35000, 'total_price' => 70000, 'condition_out' => 'good', 'condition_in' => 'good', 'condition_notes' => 'Nesting cookset bersih', 'created_at' => now()->subDays(6), 'updated_at' => now()->subDays(4)],

            // RENT013
            ['rental_id' => $rentals['RENT013']->id, 'item_id' => $items['Daypack 25L Osprey']->id, 'uuid' => Uuid::uuid7(), 'quantity' => 1, 'price_per_day' => 35000, 'total_price' => 105000, 'condition_out' => 'good', 'condition_in' => null, 'condition_notes' => 'Daypack 25L', 'created_at' => now()->subHours(12), 'updated_at' => now()],

            // RENT014
            ['rental_id' => $rentals['RENT014']->id, 'item_id' => $items['Lantern Camping Consina']->id, 'uuid' => Uuid::uuid7(), 'quantity' => 1, 'price_per_day' => 25000, 'total_price' => 50000, 'condition_out' => 'good', 'condition_in' => 'good', 'condition_notes' => 'Lantern camping', 'created_at' => now()->subDays(12), 'updated_at' => now()->subDays(10)],

            // RENT015
            ['rental_id' => $rentals['RENT015']->id, 'item_id' => $items['Tenda Dome 4 Orang Eiger']->id, 'uuid' => Uuid::uuid7(), 'quantity' => 2, 'price_per_day' => 75000, 'total_price' => 1500000, 'condition_out' => 'good', 'condition_in' => null, 'condition_notes' => 'Tenda dome x2', 'created_at' => now()->subDays(9), 'updated_at' => now()],
            ['rental_id' => $rentals['RENT015']->id, 'item_id' => $items['Kompor Portable Arei']->id, 'uuid' => Uuid::uuid7(), 'quantity' => 2, 'price_per_day' => 30000, 'total_price' => 600000, 'condition_out' => 'good', 'condition_in' => null, 'condition_notes' => 'Kompor x2', 'created_at' => now()->subDays(9), 'updated_at' => now()],
            ['rental_id' => $rentals['RENT015']->id, 'item_id' => $items['Headlamp LED Eiger']->id, 'uuid' => Uuid::uuid7(), 'quantity' => 4, 'price_per_day' => 20000, 'total_price' => 800000, 'condition_out' => 'good', 'condition_in' => null, 'condition_notes' => 'Headlamp x4', 'created_at' => now()->subDays(9), 'updated_at' => now()],
        ]);
    }
}
