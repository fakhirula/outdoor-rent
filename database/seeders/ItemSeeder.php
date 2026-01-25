<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Ramsey\Uuid\Uuid;

class ItemSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::table('items')->insert([
            // Camping Category (id: 1)
            ['category_id' => 1, 'brand_id' => 1, 'uuid' => Uuid::uuid7(), 'name' => 'Tenda Dome 4 Orang Eiger', 'description' => 'Tenda kapasitas 4 orang dengan bahan tahan hujan dan ventilasi optimal.', 'image' => 'items/tenda-dome-4.jpg', 'quantity_total' => 10, 'quantity_available' => 10, 'rental_price_per_day' => 75000, 'status' => 'available', 'created_at' => now(), 'updated_at' => now()],
            ['category_id' => 1, 'brand_id' => 2, 'uuid' => Uuid::uuid7(), 'name' => 'Tenda Ultralight 2P Consina', 'description' => 'Tenda ringan untuk 2 orang, cocok untuk backpacking.', 'image' => 'items/tenda-ultralight.jpg', 'quantity_total' => 8, 'quantity_available' => 8, 'rental_price_per_day' => 65000, 'status' => 'available', 'created_at' => now(), 'updated_at' => now()],
            ['category_id' => 1, 'brand_id' => 5, 'uuid' => Uuid::uuid7(), 'name' => 'Tenda Family 6P The North Face', 'description' => 'Tenda besar untuk keluarga hingga 6 orang dengan ruang vestibule.', 'image' => 'items/tenda-family-6.jpg', 'quantity_total' => 5, 'quantity_available' => 5, 'rental_price_per_day' => 120000, 'status' => 'available', 'created_at' => now(), 'updated_at' => now()],
            
            // Hiking Category (id: 2)
            ['category_id' => 2, 'brand_id' => 4, 'uuid' => Uuid::uuid7(), 'name' => 'Carrier 60L Deuter', 'description' => 'Tas gunung kapasitas besar dengan sistem punggung ventilasi.', 'image' => 'items/carrier-60l.jpg', 'quantity_total' => 12, 'quantity_available' => 12, 'rental_price_per_day' => 50000, 'status' => 'available', 'created_at' => now(), 'updated_at' => now()],
            ['category_id' => 2, 'brand_id' => 7, 'uuid' => Uuid::uuid7(), 'name' => 'Backpack 45L Osprey', 'description' => 'Daypack besar dengan kompartemen laptop dan hydration sleeve.', 'image' => 'items/backpack-45l.jpg', 'quantity_total' => 10, 'quantity_available' => 10, 'rental_price_per_day' => 45000, 'status' => 'available', 'created_at' => now(), 'updated_at' => now()],
            
            // Cooking Category (id: 3)
            ['category_id' => 3, 'brand_id' => 3, 'uuid' => Uuid::uuid7(), 'name' => 'Kompor Portable Arei', 'description' => 'Kompor mini praktis dengan sistem windproof.', 'image' => 'items/kompor-portable.jpg', 'quantity_total' => 15, 'quantity_available' => 15, 'rental_price_per_day' => 30000, 'status' => 'available', 'created_at' => now(), 'updated_at' => now()],
            ['category_id' => 3, 'brand_id' => 2, 'uuid' => Uuid::uuid7(), 'name' => 'Cooking Set Consina', 'description' => 'Set lengkap peralatan masak outdoor untuk 4 orang.', 'image' => 'items/cooking-set.jpg', 'quantity_total' => 12, 'quantity_available' => 12, 'rental_price_per_day' => 40000, 'status' => 'available', 'created_at' => now(), 'updated_at' => now()],
            ['category_id' => 3, 'brand_id' => 1, 'uuid' => Uuid::uuid7(), 'name' => 'Nesting Cook Set Eiger', 'description' => 'Peralatan masak stackable hemat ruang.', 'image' => 'items/nesting-cookset.jpg', 'quantity_total' => 10, 'quantity_available' => 10, 'rental_price_per_day' => 35000, 'status' => 'available', 'created_at' => now(), 'updated_at' => now()],
            
            // Sleeping Gear Category (id: 4)
            ['category_id' => 4, 'brand_id' => 4, 'uuid' => Uuid::uuid7(), 'name' => 'Sleeping Bag Deuter -10°C', 'description' => 'Sleeping bag untuk cuaca dingin dengan insulasi synthetic.', 'image' => 'items/sleeping-bag-winter.jpg', 'quantity_total' => 15, 'quantity_available' => 15, 'rental_price_per_day' => 60000, 'status' => 'available', 'created_at' => now(), 'updated_at' => now()],
            ['category_id' => 4, 'brand_id' => 5, 'uuid' => Uuid::uuid7(), 'name' => 'Sleeping Pad The North Face', 'description' => 'Matras self-inflating dengan R-value tinggi.', 'image' => 'items/sleeping-pad.jpg', 'quantity_total' => 20, 'quantity_available' => 20, 'rental_price_per_day' => 25000, 'status' => 'available', 'created_at' => now(), 'updated_at' => now()],
            
            // Backpack & Carrier Category (id: 5)
            ['category_id' => 5, 'brand_id' => 7, 'uuid' => Uuid::uuid7(), 'name' => 'Daypack 25L Osprey', 'description' => 'Daypack serbaguna untuk hiking sehari.', 'image' => 'items/daypack-25l.jpg', 'quantity_total' => 18, 'quantity_available' => 18, 'rental_price_per_day' => 35000, 'status' => 'available', 'created_at' => now(), 'updated_at' => now()],
            
            // Climbing Category (id: 6)
            ['category_id' => 6, 'brand_id' => 15, 'uuid' => Uuid::uuid7(), 'name' => 'Harness Black Diamond', 'description' => 'Full body harness untuk rock climbing dan via ferrata.', 'image' => 'items/harness.jpg', 'quantity_total' => 10, 'quantity_available' => 10, 'rental_price_per_day' => 55000, 'status' => 'available', 'created_at' => now(), 'updated_at' => now()],
            
            // Lighting Category (id: 8)
            ['category_id' => 8, 'brand_id' => 1, 'uuid' => Uuid::uuid7(), 'name' => 'Headlamp LED Eiger', 'description' => 'Headlamp 300 lumens dengan red light mode.', 'image' => 'items/headlamp.jpg', 'quantity_total' => 25, 'quantity_available' => 25, 'rental_price_per_day' => 20000, 'status' => 'available', 'created_at' => now(), 'updated_at' => now()],
            ['category_id' => 8, 'brand_id' => 2, 'uuid' => Uuid::uuid7(), 'name' => 'Lantern Camping Consina', 'description' => 'Lampu camping gantung dengan 3 mode pencahayaan.', 'image' => 'items/lantern.jpg', 'quantity_total' => 15, 'quantity_available' => 15, 'rental_price_per_day' => 25000, 'status' => 'available', 'created_at' => now(), 'updated_at' => now()],
            
            // Water & Hydration Category (id: 9)
            ['category_id' => 9, 'brand_id' => 4, 'uuid' => Uuid::uuid7(), 'name' => 'Hydration Pack 2L Deuter', 'description' => 'Water bladder 2 liter dengan tube insulasi.', 'image' => 'items/hydration-pack.jpg', 'quantity_total' => 20, 'quantity_available' => 20, 'rental_price_per_day' => 30000, 'status' => 'available', 'created_at' => now(), 'updated_at' => now()],
        ]);
    }
}
