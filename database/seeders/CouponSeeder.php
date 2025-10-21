<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class CouponSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::table('coupons')->insert([
            ['name' => 'Diskon Camping', 'code' => 'CAMP10', 'type' => 'percentage', 'value' => 10, 'applicable_to' => 'category', 'category_id' => 1, 'item_id' => 1, 'minimum_rent_days' => 2, 'start_date' => now(), 'end_date' => now()->addDays(30), 'status' => 'active', 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'Diskon Kompor', 'code' => 'COOK50', 'type' => 'fixed', 'value' => 5000, 'applicable_to' => 'item', 'category_id' => 2, 'item_id' => 3, 'minimum_rent_days' => 1, 'start_date' => now(), 'end_date' => now()->addDays(15), 'status' => 'active', 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'Diskon Umum', 'code' => 'RENTALL', 'type' => 'percentage', 'value' => 15, 'applicable_to' => 'global', 'category_id' => 3, 'item_id' => 2, 'minimum_rent_days' => 3, 'start_date' => now(), 'end_date' => now()->addDays(60), 'status' => 'active', 'created_at' => now(), 'updated_at' => now()],
        ]);
    }
}
