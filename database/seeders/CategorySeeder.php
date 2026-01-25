<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Ramsey\Uuid\Uuid;

class CategorySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::table('categories')->insert([
            ['uuid' => Uuid::uuid7(), 'name' => 'Camping & Shelter', 'description' => 'Tenda, flysheet, dan perlindungan cuaca saat berkemah', 'created_at' => now(), 'updated_at' => now()],
            ['uuid' => Uuid::uuid7(), 'name' => 'Hiking & Backpacking', 'description' => 'Carrier, daypack, trekking pole, dan perlengkapan hiking', 'created_at' => now(), 'updated_at' => now()],
            ['uuid' => Uuid::uuid7(), 'name' => 'Cooking & Kitchen', 'description' => 'Kompor, nesting, dan perlengkapan masak outdoor', 'created_at' => now(), 'updated_at' => now()],
            ['uuid' => Uuid::uuid7(), 'name' => 'Sleeping Gear', 'description' => 'Sleeping bag, matras, dan perlengkapan tidur', 'created_at' => now(), 'updated_at' => now()],
            ['uuid' => Uuid::uuid7(), 'name' => 'Lighting & Essentials', 'description' => 'Headlamp, lantern, dan perlengkapan pencahayaan', 'created_at' => now(), 'updated_at' => now()],
        ]);
    }
}
