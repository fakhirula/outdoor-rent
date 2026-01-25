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
            ['id' => 1, 'uuid' => Uuid::uuid7(), 'name' => 'Camping', 'description' => 'Peralatan untuk berkemah di alam terbuka', 'created_at' => now(), 'updated_at' => now()],
            ['id' => 2, 'uuid' => Uuid::uuid7(), 'name' => 'Hiking', 'description' => 'Peralatan mendaki gunung dan trekking', 'created_at' => now(), 'updated_at' => now()],
            ['id' => 3, 'uuid' => Uuid::uuid7(), 'name' => 'Cooking', 'description' => 'Peralatan memasak outdoor', 'created_at' => now(), 'updated_at' => now()],
            ['id' => 4, 'uuid' => Uuid::uuid7(), 'name' => 'Sleeping Gear', 'description' => 'Perlengkapan tidur outdoor', 'created_at' => now(), 'updated_at' => now()],
            ['id' => 5, 'uuid' => Uuid::uuid7(), 'name' => 'Backpack & Carrier', 'description' => 'Tas gunung dan carrier', 'created_at' => now(), 'updated_at' => now()],
            ['id' => 6, 'uuid' => Uuid::uuid7(), 'name' => 'Climbing', 'description' => 'Peralatan panjat tebing dan mountaineering', 'created_at' => now(), 'updated_at' => now()],
            ['id' => 7, 'uuid' => Uuid::uuid7(), 'name' => 'Navigation', 'description' => 'Alat navigasi dan komunikasi', 'created_at' => now(), 'updated_at' => now()],
            ['id' => 8, 'uuid' => Uuid::uuid7(), 'name' => 'Lighting', 'description' => 'Penerangan outdoor seperti headlamp dan lantern', 'created_at' => now(), 'updated_at' => now()],
            ['id' => 9, 'uuid' => Uuid::uuid7(), 'name' => 'Water & Hydration', 'description' => 'Perlengkapan air dan hidrasi', 'created_at' => now(), 'updated_at' => now()],
            ['id' => 10, 'uuid' => Uuid::uuid7(), 'name' => 'Clothing', 'description' => 'Pakaian outdoor dan apparel', 'created_at' => now(), 'updated_at' => now()],
            ['id' => 11, 'uuid' => Uuid::uuid7(), 'name' => 'Footwear', 'description' => 'Sepatu dan sandal outdoor', 'created_at' => now(), 'updated_at' => now()],
            ['id' => 12, 'uuid' => Uuid::uuid7(), 'name' => 'Safety & Emergency', 'description' => 'Peralatan keselamatan dan darurat', 'created_at' => now(), 'updated_at' => now()],
            ['id' => 13, 'uuid' => Uuid::uuid7(), 'name' => 'Electronics', 'description' => 'Elektronik outdoor seperti GPS dan powerbank', 'created_at' => now(), 'updated_at' => now()],
            ['id' => 14, 'uuid' => Uuid::uuid7(), 'name' => 'Tools & Repair', 'description' => 'Perkakas dan perlengkapan perbaikan', 'created_at' => now(), 'updated_at' => now()],
            ['id' => 15, 'uuid' => Uuid::uuid7(), 'name' => 'Accessories', 'description' => 'Aksesoris outdoor lainnya', 'created_at' => now(), 'updated_at' => now()],
        ]);
    }
}
