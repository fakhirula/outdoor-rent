<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Ramsey\Uuid\Uuid;
use App\Models\Rental;
use App\Models\Bundle;

class RentalBundleSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $rentals = Rental::whereIn('rental_code', ['RENT001', 'RENT002'])->get()->keyBy('rental_code');
        $bundles = Bundle::whereIn('name', ['Camping Starter Pack', 'Hiking Light Pack'])->get()->keyBy('name');

        DB::table('rental_bundles')->insert([
            [
                'rental_id' => $rentals['RENT001']->id,
                'bundle_id' => $bundles['Camping Starter Pack']->id,
                'uuid' => Uuid::uuid7(),
                'quantity' => 1,
                'price_per_day' => 120000,
                'total_price' => 360000,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'rental_id' => $rentals['RENT002']->id,
                'bundle_id' => $bundles['Hiking Light Pack']->id,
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
