<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Ramsey\Uuid\Uuid;

class RentalItemSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::table('rental_items')->insert([
            // RENT001 - Tenda untuk camping keluarga (3 days)
            ['rental_id' => 1, 'item_id' => 1, 'uuid' => Uuid::uuid7(), 'quantity' => 1, 'price_per_day' => 75000, 'total_price' => 225000, 'condition_out' => 'good', 'condition_in' => null, 'condition_notes' => 'Sedang dipinjam', 'created_at' => now()->subDays(5), 'updated_at' => now()],
            
            // RENT002 - Carrier untuk hiking (2 days)
            ['rental_id' => 2, 'item_id' => 4, 'uuid' => Uuid::uuid7(), 'quantity' => 1, 'price_per_day' => 50000, 'total_price' => 100000, 'condition_out' => 'good', 'condition_in' => null, 'condition_notes' => 'Sedang digunakan', 'created_at' => now()->subDays(3), 'updated_at' => now()],
            
            // RENT003 - Kompor portable (1 day) - SUDAH DIKEMBALIKAN
            ['rental_id' => 3, 'item_id' => 6, 'uuid' => Uuid::uuid7(), 'quantity' => 1, 'price_per_day' => 30000, 'total_price' => 30000, 'condition_out' => 'good', 'condition_in' => 'good', 'condition_notes' => 'Dikembalikan dalam kondisi bersih', 'created_at' => now()->subDays(7), 'updated_at' => now()->subDays(6)],
            
            // RENT004 - Paket camping 1 minggu
            ['rental_id' => 4, 'item_id' => 1, 'uuid' => Uuid::uuid7(), 'quantity' => 1, 'price_per_day' => 75000, 'total_price' => 525000, 'condition_out' => 'good', 'condition_in' => null, 'condition_notes' => 'Tenda dome', 'created_at' => now()->subDays(2), 'updated_at' => now()],
            ['rental_id' => 4, 'item_id' => 9, 'uuid' => Uuid::uuid7(), 'quantity' => 2, 'price_per_day' => 60000, 'total_price' => 840000, 'condition_out' => 'good', 'condition_in' => null, 'condition_notes' => 'Sleeping bag untuk 2 orang', 'created_at' => now()->subDays(2), 'updated_at' => now()],
            
            // RENT005 - Backpack (2 days) - TERLAMBAT 1 HARI
            ['rental_id' => 5, 'item_id' => 5, 'uuid' => Uuid::uuid7(), 'quantity' => 1, 'price_per_day' => 45000, 'total_price' => 90000, 'condition_out' => 'good', 'condition_in' => 'good', 'condition_notes' => 'Terlambat 1 hari, kondisi baik', 'created_at' => now()->subDays(10), 'updated_at' => now()->subDays(7)],
            
            // RENT006 - Weekend camping
            ['rental_id' => 6, 'item_id' => 2, 'uuid' => Uuid::uuid7(), 'quantity' => 1, 'price_per_day' => 65000, 'total_price' => 130000, 'condition_out' => 'good', 'condition_in' => null, 'condition_notes' => 'Tenda ultralight', 'created_at' => now()->subDays(1), 'updated_at' => now()],
            
            // RENT007 - Menunggu pembayaran
            ['rental_id' => 7, 'item_id' => 3, 'uuid' => Uuid::uuid7(), 'quantity' => 1, 'price_per_day' => 120000, 'total_price' => 480000, 'condition_out' => 'pending', 'condition_in' => null, 'condition_notes' => 'Menunggu konfirmasi pembayaran', 'created_at' => now(), 'updated_at' => now()],
            
            // RENT008 - Sudah selesai (3 days)
            ['rental_id' => 8, 'item_id' => 7, 'uuid' => Uuid::uuid7(), 'quantity' => 1, 'price_per_day' => 40000, 'total_price' => 120000, 'condition_out' => 'good', 'condition_in' => 'good', 'condition_notes' => 'Cooking set dikembalikan lengkap', 'created_at' => now()->subDays(15), 'updated_at' => now()->subDays(12)],
            
            // RENT009 - Paket hiking lengkap (6 days)
            ['rental_id' => 9, 'item_id' => 4, 'uuid' => Uuid::uuid7(), 'quantity' => 1, 'price_per_day' => 50000, 'total_price' => 300000, 'condition_out' => 'good', 'condition_in' => null, 'condition_notes' => 'Carrier 60L', 'created_at' => now()->subDays(4), 'updated_at' => now()],
            ['rental_id' => 9, 'item_id' => 13, 'uuid' => Uuid::uuid7(), 'quantity' => 2, 'price_per_day' => 20000, 'total_price' => 240000, 'condition_out' => 'good', 'condition_in' => null, 'condition_notes' => 'Headlamp LED x2', 'created_at' => now()->subDays(4), 'updated_at' => now()],
            
            // RENT010 - Sudah dikembalikan dengan kerusakan (3 days)
            ['rental_id' => 10, 'item_id' => 10, 'uuid' => Uuid::uuid7(), 'quantity' => 1, 'price_per_day' => 25000, 'total_price' => 75000, 'condition_out' => 'good', 'condition_in' => 'damaged', 'condition_notes' => 'Sleeping pad bocor kecil', 'created_at' => now()->subDays(20), 'updated_at' => now()->subDays(15)],
            
            // RENT011 - Rental jangka panjang (10 days)
            ['rental_id' => 11, 'item_id' => 3, 'uuid' => Uuid::uuid7(), 'quantity' => 1, 'price_per_day' => 120000, 'total_price' => 1200000, 'condition_out' => 'good', 'condition_in' => null, 'condition_notes' => 'Tenda family besar', 'created_at' => now()->subDays(8), 'updated_at' => now()],
            
            // RENT012 - Sudah selesai (2 days)
            ['rental_id' => 12, 'item_id' => 8, 'uuid' => Uuid::uuid7(), 'quantity' => 1, 'price_per_day' => 35000, 'total_price' => 70000, 'condition_out' => 'good', 'condition_in' => 'good', 'condition_notes' => 'Nesting cookset bersih', 'created_at' => now()->subDays(6), 'updated_at' => now()->subDays(4)],
            
            // RENT013 - Baru dipinjam (3 days)
            ['rental_id' => 13, 'item_id' => 11, 'uuid' => Uuid::uuid7(), 'quantity' => 1, 'price_per_day' => 35000, 'total_price' => 105000, 'condition_out' => 'good', 'condition_in' => null, 'condition_notes' => 'Daypack 25L', 'created_at' => now()->subHours(12), 'updated_at' => now()],
            
            // RENT014 - Sudah selesai (2 days)
            ['rental_id' => 14, 'item_id' => 14, 'uuid' => Uuid::uuid7(), 'quantity' => 1, 'price_per_day' => 25000, 'total_price' => 50000, 'condition_out' => 'good', 'condition_in' => 'good', 'condition_notes' => 'Lantern camping', 'created_at' => now()->subDays(12), 'updated_at' => now()->subDays(10)],
            
            // RENT015 - Paket group (10 days)
            ['rental_id' => 15, 'item_id' => 1, 'uuid' => Uuid::uuid7(), 'quantity' => 2, 'price_per_day' => 75000, 'total_price' => 1500000, 'condition_out' => 'good', 'condition_in' => null, 'condition_notes' => 'Tenda dome x2', 'created_at' => now()->subDays(9), 'updated_at' => now()],
            ['rental_id' => 15, 'item_id' => 6, 'uuid' => Uuid::uuid7(), 'quantity' => 2, 'price_per_day' => 30000, 'total_price' => 600000, 'condition_out' => 'good', 'condition_in' => null, 'condition_notes' => 'Kompor x2', 'created_at' => now()->subDays(9), 'updated_at' => now()],
            ['rental_id' => 15, 'item_id' => 13, 'uuid' => Uuid::uuid7(), 'quantity' => 4, 'price_per_day' => 20000, 'total_price' => 800000, 'condition_out' => 'good', 'condition_in' => null, 'condition_notes' => 'Headlamp x4', 'created_at' => now()->subDays(9), 'updated_at' => now()],
        ]);
    }
}
