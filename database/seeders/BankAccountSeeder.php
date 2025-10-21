<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class BankAccountSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::table('bank_accounts')->insert([
            ['bank_name' => 'BCA', 'account_number' => '1234567890', 'account_holder' => 'OutdoorRent Admin', 'is_active' => true, 'created_at' => now(), 'updated_at' => now()],
            ['bank_name' => 'Mandiri', 'account_number' => '9876543210', 'account_holder' => 'OutdoorRent Admin', 'is_active' => true, 'created_at' => now(), 'updated_at' => now()],
            ['bank_name' => 'BRI', 'account_number' => '1122334455', 'account_holder' => 'OutdoorRent Admin', 'is_active' => false, 'created_at' => now(), 'updated_at' => now()],
        ]);
    }
}
