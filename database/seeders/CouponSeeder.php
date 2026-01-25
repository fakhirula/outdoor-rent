<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Ramsey\Uuid\Uuid;

class CouponSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::table('coupons')->insert([
            ['uuid' => Uuid::uuid7(), 'name' => 'Diskon Camping 10%', 'code' => 'CAMP10', 'type' => 'percentage', 'value' => 10, 'applicable_to' => 'category', 'category_id' => 1, 'item_id' => null, 'minimum_rent_days' => 2, 'start_date' => now(), 'end_date' => now()->addDays(30), 'status' => 'active', 'created_at' => now(), 'updated_at' => now()],
            ['uuid' => Uuid::uuid7(), 'name' => 'Diskon Hiking 15%', 'code' => 'HIKE15', 'type' => 'percentage', 'value' => 15, 'applicable_to' => 'category', 'category_id' => 2, 'item_id' => null, 'minimum_rent_days' => 3, 'start_date' => now(), 'end_date' => now()->addDays(30), 'status' => 'active', 'created_at' => now(), 'updated_at' => now()],
            ['uuid' => Uuid::uuid7(), 'name' => 'Diskon Cooking 5rb', 'code' => 'COOK5K', 'type' => 'fixed', 'value' => 5000, 'applicable_to' => 'category', 'category_id' => 3, 'item_id' => null, 'minimum_rent_days' => 1, 'start_date' => now(), 'end_date' => now()->addDays(15), 'status' => 'active', 'created_at' => now(), 'updated_at' => now()],
            ['uuid' => Uuid::uuid7(), 'name' => 'Diskon Umum 20%', 'code' => 'RENTALL20', 'type' => 'percentage', 'value' => 20, 'applicable_to' => 'global', 'category_id' => null, 'item_id' => null, 'minimum_rent_days' => 5, 'start_date' => now(), 'end_date' => now()->addDays(60), 'status' => 'active', 'created_at' => now(), 'updated_at' => now()],
        ]);
    }
}
