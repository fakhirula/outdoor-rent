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
            CategorySeeder::class,
            ItemSeeder::class,
            CouponSeeder::class,
            BankAccountSeeder::class,

            RentalSeeder::class,
            RentalItemSeeder::class,
            RentalCouponSeeder::class,
            PaymentSeeder::class,
        ]);
    }
}
