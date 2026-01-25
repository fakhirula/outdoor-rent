<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Ramsey\Uuid\Uuid;

class RentalBundleSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::table('rental_bundles')->insert([
            [
                'rental_id' => 1,
                'bundle_id' => 1,
                'uuid' => Uuid::uuid7(),
                'quantity' => 1,
                'price_per_day' => 120000,
                'total_price' => 360000,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'rental_id' => 2,
                'bundle_id' => 2,
                'uuid' => Uuid::uuid7(),
                'quantity' => 1,
                'price_per_day' => 90000,
                'total_price' => 180000,
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);
    }
}
