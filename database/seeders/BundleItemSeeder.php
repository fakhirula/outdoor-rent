<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Ramsey\Uuid\Uuid;

class BundleItemSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::table('bundle_items')->insert([
            [
                'bundle_id' => 1,
                'item_id' => 1,
                'uuid' => Uuid::uuid7(),
                'quantity' => 1,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'bundle_id' => 1,
                'item_id' => 3,
                'uuid' => Uuid::uuid7(),
                'quantity' => 1,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'bundle_id' => 2,
                'item_id' => 2,
                'uuid' => Uuid::uuid7(),
                'quantity' => 1,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'bundle_id' => 2,
                'item_id' => 3,
                'uuid' => Uuid::uuid7(),
                'quantity' => 1,
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);
    }
}
