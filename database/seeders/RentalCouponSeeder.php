<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Ramsey\Uuid\Uuid;

class RentalCouponSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::table('rental_coupons')->insert([
            ['rental_id' => 1, 'coupon_id' => 1, 'uuid' => Uuid::uuid7(), 'discount_value' => 10000, 'created_at' => now(), 'updated_at' => now()],
            ['rental_id' => 3, 'coupon_id' => 2, 'uuid' => Uuid::uuid7(), 'discount_value' => 5000, 'created_at' => now(), 'updated_at' => now()],
            ['rental_id' => 2, 'coupon_id' => 3, 'uuid' => Uuid::uuid7(), 'discount_value' => 0, 'created_at' => now(), 'updated_at' => now()],
        ]);
    }
}
