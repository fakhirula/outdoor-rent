<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class RentalItemSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::table('rental_items')->insert([
            ['rental_id' => 1, 'item_id' => 1, 'quantity' => 1, 'price_per_day' => 75000, 'total_price' => 225000, 'created_at' => now(), 'updated_at' => now()],
            ['rental_id' => 2, 'item_id' => 2, 'quantity' => 1, 'price_per_day' => 50000, 'total_price' => 100000, 'created_at' => now(), 'updated_at' => now()],
            ['rental_id' => 3, 'item_id' => 3, 'quantity' => 1, 'price_per_day' => 30000, 'total_price' => 30000, 'created_at' => now(), 'updated_at' => now()],
        ]);
    }
}
