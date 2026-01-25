<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Ramsey\Uuid\Uuid;

class InventoryMovementSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::table('inventory_movements')->insert([
            ['uuid' => Uuid::uuid7(), 'item_id' => 1, 'rental_item_id' => 1, 'user_id' => 1, 'source' => 'rental', 'quantity_change' => -1, 'related_table' => 'rentals', 'related_id' => 1, 'notes' => 'Tenda dome dipinjam untuk rental RENT001', 'created_at' => now()->subDays(5), 'updated_at' => now()->subDays(5)],
            ['uuid' => Uuid::uuid7(), 'item_id' => 1, 'rental_item_id' => null, 'user_id' => 1, 'source' => 'return', 'quantity_change' => 1, 'related_table' => 'rentals', 'related_id' => 1, 'notes' => 'Tenda dome dikembalikan dari rental RENT001', 'created_at' => now()->subDays(4), 'updated_at' => now()->subDays(4)],
            ['uuid' => Uuid::uuid7(), 'item_id' => 2, 'rental_item_id' => 2, 'user_id' => 1, 'source' => 'rental', 'quantity_change' => -1, 'related_table' => 'rentals', 'related_id' => 2, 'notes' => 'Carrier 60L dipinjam untuk rental RENT002', 'created_at' => now()->subDays(3), 'updated_at' => now()->subDays(3)],
            ['uuid' => Uuid::uuid7(), 'item_id' => 3, 'rental_item_id' => 3, 'user_id' => 1, 'source' => 'rental', 'quantity_change' => -1, 'related_table' => 'rentals', 'related_id' => 3, 'notes' => 'Kompor portable dipinjam untuk rental RENT003', 'created_at' => now()->subDays(7), 'updated_at' => now()->subDays(7)],
            ['uuid' => Uuid::uuid7(), 'item_id' => 3, 'rental_item_id' => null, 'user_id' => 1, 'source' => 'return', 'quantity_change' => 1, 'related_table' => 'rentals', 'related_id' => 3, 'notes' => 'Kompor portable dikembalikan dari rental RENT003', 'created_at' => now()->subDays(6), 'updated_at' => now()->subDays(6)],
            ['uuid' => Uuid::uuid7(), 'item_id' => 9, 'rental_item_id' => null, 'user_id' => 1, 'source' => 'adjustment', 'quantity_change' => 2, 'related_table' => null, 'related_id' => null, 'notes' => 'Adjustment: Stok koreksi sleeping bag (stock opname)', 'created_at' => now()->subDays(2), 'updated_at' => now()->subDays(2)],
            ['uuid' => Uuid::uuid7(), 'item_id' => 1, 'rental_item_id' => null, 'user_id' => 1, 'source' => 'manual', 'quantity_change' => -2, 'related_table' => null, 'related_id' => null, 'notes' => 'Manual adjustment: 2 tenda dihapus dari stok (kerusakan)', 'created_at' => now()->subDays(1), 'updated_at' => now()->subDays(1)],
        ]);
    }
}
