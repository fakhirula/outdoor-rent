<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Ramsey\Uuid\Uuid;

class BundleSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::table('bundles')->insert([
            [
                'id' => 1,
                'uuid' => Uuid::uuid7(),
                'name' => 'Camping Starter Pack',
                'description' => 'Paket tenda dan kompor untuk 2-4 orang.',
                'price_per_day' => 120000,
                'status' => 'active',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'id' => 2,
                'uuid' => Uuid::uuid7(),
                'name' => 'Hiking Light Pack',
                'description' => 'Carrier dan kompor ringan untuk pendakian singkat.',
                'price_per_day' => 90000,
                'status' => 'active',
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);
    }
}
