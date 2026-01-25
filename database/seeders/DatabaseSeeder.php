<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $this->call([
            UserSeeder::class,
            BrandSeeder::class,
            CategorySeeder::class,
            ItemSeeder::class,
            BundleSeeder::class,
            BundleItemSeeder::class,
            CouponSeeder::class,
            BankAccountSeeder::class,

            RentalSeeder::class,
            RentalItemSeeder::class,
            ItemConditionSeeder::class,
            RentalBundleSeeder::class,
            RentalCouponSeeder::class,
            PaymentSeeder::class,

            ReservationSeeder::class,
            InventoryMovementSeeder::class,
        ]);
    }
}
