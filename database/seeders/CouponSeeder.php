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
            ['uuid' => Uuid::uuid7(), 'name' => 'Weekend Special', 'code' => 'WEEKEND', 'type' => 'percentage', 'value' => 12, 'applicable_to' => 'global', 'category_id' => null, 'item_id' => null, 'minimum_rent_days' => 2, 'start_date' => now(), 'end_date' => now()->addDays(14), 'status' => 'active', 'created_at' => now(), 'updated_at' => now()],
            ['uuid' => Uuid::uuid7(), 'name' => 'First Timer 10rb', 'code' => 'FIRST10K', 'type' => 'fixed', 'value' => 10000, 'applicable_to' => 'global', 'category_id' => null, 'item_id' => null, 'minimum_rent_days' => 1, 'start_date' => now(), 'end_date' => now()->addDays(90), 'status' => 'active', 'created_at' => now(), 'updated_at' => now()],
            ['uuid' => Uuid::uuid7(), 'name' => 'Long Rent 25%', 'code' => 'LONG25', 'type' => 'percentage', 'value' => 25, 'applicable_to' => 'global', 'category_id' => null, 'item_id' => null, 'minimum_rent_days' => 7, 'start_date' => now(), 'end_date' => now()->addDays(120), 'status' => 'active', 'created_at' => now(), 'updated_at' => now()],
            ['uuid' => Uuid::uuid7(), 'name' => 'Sleeping Gear 15rb', 'code' => 'SLEEP15K', 'type' => 'fixed', 'value' => 15000, 'applicable_to' => 'category', 'category_id' => 4, 'item_id' => null, 'minimum_rent_days' => 2, 'start_date' => now(), 'end_date' => now()->addDays(45), 'status' => 'active', 'created_at' => now(), 'updated_at' => now()],
            ['uuid' => Uuid::uuid7(), 'name' => 'Backpack Promo 18%', 'code' => 'BACKPACK18', 'type' => 'percentage', 'value' => 18, 'applicable_to' => 'category', 'category_id' => 5, 'item_id' => null, 'minimum_rent_days' => 3, 'start_date' => now(), 'end_date' => now()->addDays(30), 'status' => 'active', 'created_at' => now(), 'updated_at' => now()],
            ['uuid' => Uuid::uuid7(), 'name' => 'Climbing Gear 20rb', 'code' => 'CLIMB20K', 'type' => 'fixed', 'value' => 20000, 'applicable_to' => 'category', 'category_id' => 6, 'item_id' => null, 'minimum_rent_days' => 1, 'start_date' => now(), 'end_date' => now()->addDays(60), 'status' => 'active', 'created_at' => now(), 'updated_at' => now()],
            ['uuid' => Uuid::uuid7(), 'name' => 'Early Bird 30%', 'code' => 'EARLY30', 'type' => 'percentage', 'value' => 30, 'applicable_to' => 'global', 'category_id' => null, 'item_id' => null, 'minimum_rent_days' => 4, 'start_date' => now(), 'end_date' => now()->addDays(21), 'status' => 'active', 'created_at' => now(), 'updated_at' => now()],
            ['uuid' => Uuid::uuid7(), 'name' => 'Navigation Gear 8rb', 'code' => 'NAV8K', 'type' => 'fixed', 'value' => 8000, 'applicable_to' => 'category', 'category_id' => 7, 'item_id' => null, 'minimum_rent_days' => 2, 'start_date' => now(), 'end_date' => now()->addDays(30), 'status' => 'active', 'created_at' => now(), 'updated_at' => now()],
            ['uuid' => Uuid::uuid7(), 'name' => 'Lighting Special 10%', 'code' => 'LIGHT10', 'type' => 'percentage', 'value' => 10, 'applicable_to' => 'category', 'category_id' => 8, 'item_id' => null, 'minimum_rent_days' => 1, 'start_date' => now(), 'end_date' => now()->addDays(40), 'status' => 'active', 'created_at' => now(), 'updated_at' => now()],
            ['uuid' => Uuid::uuid7(), 'name' => 'Hydration Pack 12rb', 'code' => 'HYDRO12K', 'type' => 'fixed', 'value' => 12000, 'applicable_to' => 'category', 'category_id' => 9, 'item_id' => null, 'minimum_rent_days' => 2, 'start_date' => now(), 'end_date' => now()->addDays(35), 'status' => 'active', 'created_at' => now(), 'updated_at' => now()],
            ['uuid' => Uuid::uuid7(), 'name' => 'Member Exclusive 35%', 'code' => 'MEMBER35', 'type' => 'percentage', 'value' => 35, 'applicable_to' => 'global', 'category_id' => null, 'item_id' => null, 'minimum_rent_days' => 3, 'start_date' => now(), 'end_date' => now()->addDays(180), 'status' => 'active', 'created_at' => now(), 'updated_at' => now()],
        ]);
    }
}
