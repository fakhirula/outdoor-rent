<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class ItemSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::table('items')->insert([
            ['category_id' => 1, 'name' => 'Tenda Dome 4 Orang', 'description' => 'Tenda kapasitas 4 orang dengan bahan tahan hujan.', 'image' => 'items/tenda.jpg', 'quantity_total' => 10, 'quantity_available' => 10, 'rental_price_per_day' => 75000, 'status' => 'available', 'created_at' => now(), 'updated_at' => now()],
            ['category_id' => 2, 'name' => 'Carrier 60L', 'description' => 'Tas gunung kapasitas besar, cocok untuk pendakian multi-hari.', 'image' => 'items/carrier.jpg', 'quantity_total' => 5, 'quantity_available' => 5, 'rental_price_per_day' => 50000, 'status' => 'available', 'created_at' => now(), 'updated_at' => now()],
            ['category_id' => 3, 'name' => 'Kompor Portable', 'description' => 'Kompor mini praktis untuk memasak di alam terbuka.', 'image' => 'items/kompor.jpg', 'quantity_total' => 8, 'quantity_available' => 8, 'rental_price_per_day' => 30000, 'status' => 'available', 'created_at' => now(), 'updated_at' => now()],
        ]);
    }
}
