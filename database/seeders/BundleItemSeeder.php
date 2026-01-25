<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Ramsey\Uuid\Uuid;
use App\Models\Bundle;
use App\Models\Item;

class BundleItemSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $bundles = Bundle::whereIn('name', [
            'Camping Starter Pack',
            'Hiking Light Pack',
        ])->get()->keyBy('name');

        $items = Item::whereIn('name', [
            'Tenda Dome 4 Orang Eiger',
            'Tenda Family 6P The North Face',
            'Tenda Ultralight 2P Consina',
        ])->get()->keyBy('name');

        DB::table('bundle_items')->insert([
            [
                'bundle_id' => $bundles['Camping Starter Pack']->id,
                'item_id' => $items['Tenda Dome 4 Orang Eiger']->id,
                'uuid' => Uuid::uuid7(),
                'quantity' => 1,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'bundle_id' => $bundles['Camping Starter Pack']->id,
                'item_id' => $items['Tenda Family 6P The North Face']->id,
                'uuid' => Uuid::uuid7(),
                'quantity' => 1,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'bundle_id' => $bundles['Hiking Light Pack']->id,
                'item_id' => $items['Tenda Ultralight 2P Consina']->id,
                'uuid' => Uuid::uuid7(),
                'quantity' => 1,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'bundle_id' => $bundles['Hiking Light Pack']->id,
                'item_id' => $items['Tenda Family 6P The North Face']->id,
                'uuid' => Uuid::uuid7(),
                'quantity' => 1,
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);
    }
}
