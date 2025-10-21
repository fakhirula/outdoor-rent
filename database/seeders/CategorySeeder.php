<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class CategorySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::table('categories')->insert([
            ['id' => 1, 'name' => 'Camping', 'description' => 'Peralatan untuk berkemah', 'created_at' => now(), 'updated_at' => now()],
            ['id' => 2, 'name' => 'Hiking', 'description' => 'Peralatan mendaki gunung', 'created_at' => now(), 'updated_at' => now()],
            ['id' => 3, 'name' => 'Cooking', 'description' => 'Peralatan memasak outdoor', 'created_at' => now(), 'updated_at' => now()],
        ]);
    }
}
