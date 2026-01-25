<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Ramsey\Uuid\Uuid;

class BankAccountSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::table('bank_accounts')->insert([
            ['uuid' => Uuid::uuid7(), 'bank_name' => 'BCA', 'account_number' => '1234567890', 'account_holder' => 'OutdoorRent Admin', 'logo' => 'banks/bca.png', 'is_active' => true, 'created_at' => now(), 'updated_at' => now()],
            ['uuid' => Uuid::uuid7(), 'bank_name' => 'Mandiri', 'account_number' => '9876543210', 'account_holder' => 'OutdoorRent Admin', 'logo' => 'banks/mandiri.png', 'is_active' => true, 'created_at' => now(), 'updated_at' => now()],
            ['uuid' => Uuid::uuid7(), 'bank_name' => 'BRI', 'account_number' => '1122334455', 'account_holder' => 'OutdoorRent Admin', 'logo' => 'banks/bri.png', 'is_active' => true, 'created_at' => now(), 'updated_at' => now()],
            ['uuid' => Uuid::uuid7(), 'bank_name' => 'BNI', 'account_number' => '5544332211', 'account_holder' => 'OutdoorRent Admin', 'logo' => 'banks/bni.png', 'is_active' => true, 'created_at' => now(), 'updated_at' => now()],
        ]);
    }
}
