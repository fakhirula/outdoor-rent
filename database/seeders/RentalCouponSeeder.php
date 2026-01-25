<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Ramsey\Uuid\Uuid;
use App\Models\Rental;
use App\Models\Coupon;

class RentalCouponSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $rentals = Rental::whereIn('rental_code', ['RENT001','RENT003','RENT002'])->get()->keyBy('rental_code');
        $coupons = Coupon::whereIn('code', ['CAMP10','HIKE15','COOK5K'])->get()->keyBy('code');

        DB::table('rental_coupons')->insert([
            ['rental_id' => $rentals['RENT001']->id, 'coupon_id' => $coupons['CAMP10']->id, 'uuid' => Uuid::uuid7(), 'discount_value' => 10000, 'created_at' => now(), 'updated_at' => now()],
            ['rental_id' => $rentals['RENT003']->id, 'coupon_id' => $coupons['HIKE15']->id, 'uuid' => Uuid::uuid7(), 'discount_value' => 5000, 'created_at' => now(), 'updated_at' => now()],
            ['rental_id' => $rentals['RENT002']->id, 'coupon_id' => $coupons['COOK5K']->id, 'uuid' => Uuid::uuid7(), 'discount_value' => 0, 'created_at' => now(), 'updated_at' => now()],
        ]);
    }
}
