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
            ['uuid' => Uuid::uuid7(), 'bank_name' => 'BCA', 'account_number' => '1234567890', 'account_holder' => 'OutdoorRent Admin', 'is_active' => true, 'created_at' => now(), 'updated_at' => now()],
            ['uuid' => Uuid::uuid7(), 'bank_name' => 'Mandiri', 'account_number' => '9876543210', 'account_holder' => 'OutdoorRent Admin', 'is_active' => true, 'created_at' => now(), 'updated_at' => now()],
            ['uuid' => Uuid::uuid7(), 'bank_name' => 'BRI', 'account_number' => '1122334455', 'account_holder' => 'OutdoorRent Admin', 'is_active' => true, 'created_at' => now(), 'updated_at' => now()],
            ['uuid' => Uuid::uuid7(), 'bank_name' => 'BNI', 'account_number' => '5544332211', 'account_holder' => 'OutdoorRent Admin', 'is_active' => true, 'created_at' => now(), 'updated_at' => now()],
            ['uuid' => Uuid::uuid7(), 'bank_name' => 'CIMB Niaga', 'account_number' => '6677889900', 'account_holder' => 'OutdoorRent Admin', 'is_active' => true, 'created_at' => now(), 'updated_at' => now()],
            ['uuid' => Uuid::uuid7(), 'bank_name' => 'Permata', 'account_number' => '1231231234', 'account_holder' => 'OutdoorRent Admin', 'is_active' => true, 'created_at' => now(), 'updated_at' => now()],
            ['uuid' => Uuid::uuid7(), 'bank_name' => 'Danamon', 'account_number' => '9879879876', 'account_holder' => 'OutdoorRent Admin', 'is_active' => true, 'created_at' => now(), 'updated_at' => now()],
            ['uuid' => Uuid::uuid7(), 'bank_name' => 'BTN', 'account_number' => '4564564567', 'account_holder' => 'OutdoorRent Admin', 'is_active' => true, 'created_at' => now(), 'updated_at' => now()],
            ['uuid' => Uuid::uuid7(), 'bank_name' => 'Bank Mega', 'account_number' => '7897897890', 'account_holder' => 'OutdoorRent Admin', 'is_active' => true, 'created_at' => now(), 'updated_at' => now()],
            ['uuid' => Uuid::uuid7(), 'bank_name' => 'OCBC NISP', 'account_number' => '3213213210', 'account_holder' => 'OutdoorRent Admin', 'is_active' => true, 'created_at' => now(), 'updated_at' => now()],
            ['uuid' => Uuid::uuid7(), 'bank_name' => 'Panin', 'account_number' => '6546546543', 'account_holder' => 'OutdoorRent Admin', 'is_active' => true, 'created_at' => now(), 'updated_at' => now()],
            ['uuid' => Uuid::uuid7(), 'bank_name' => 'Bank Syariah Indonesia', 'account_number' => '7417417412', 'account_holder' => 'OutdoorRent Admin', 'is_active' => true, 'created_at' => now(), 'updated_at' => now()],
            ['uuid' => Uuid::uuid7(), 'bank_name' => 'Bank Jago', 'account_number' => '8528528523', 'account_holder' => 'OutdoorRent Admin', 'is_active' => true, 'created_at' => now(), 'updated_at' => now()],
            ['uuid' => Uuid::uuid7(), 'bank_name' => 'Jenius', 'account_number' => '9639639634', 'account_holder' => 'OutdoorRent Admin', 'is_active' => true, 'created_at' => now(), 'updated_at' => now()],
            ['uuid' => Uuid::uuid7(), 'bank_name' => 'SeaBank', 'account_number' => '1471471475', 'account_holder' => 'OutdoorRent Admin', 'is_active' => true, 'created_at' => now(), 'updated_at' => now()],
        ]);
    }
}
