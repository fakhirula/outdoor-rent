<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Ramsey\Uuid\Uuid;
use App\Models\Item;
use App\Models\Rental;
use App\Models\RentalItem;
use App\Models\User;

class InventoryMovementSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $user = User::where('email', 'user@example.com')->first() ?? User::first();
        $items = Item::whereIn('name', [
            'Tenda Dome 4 Orang Eiger',
            'Tenda Ultralight 2P Consina',
            'Kompor Portable Arei',
            'Sleeping Bag Deuter -10°C',
        ])->get()->keyBy('name');
        $rentals = Rental::whereIn('rental_code', ['RENT001','RENT002','RENT003'])->get()->keyBy('rental_code');

        $rentalItemRENT001_Tenda = RentalItem::where('rental_id', $rentals['RENT001']->id)
            ->where('item_id', $items['Tenda Dome 4 Orang Eiger']->id)
            ->first();
        $rentalItemRENT002_Carrier = RentalItem::where('rental_id', $rentals['RENT002']->id)
            ->where('item_id', Item::where('name', 'Carrier 60L Deuter')->value('id'))
            ->first();
        $rentalItemRENT003_Kompor = RentalItem::where('rental_id', $rentals['RENT003']->id)
            ->where('item_id', $items['Kompor Portable Arei']->id)
            ->first();

        DB::table('inventory_movements')->insert([
            ['uuid' => Uuid::uuid7(), 'item_id' => $items['Tenda Dome 4 Orang Eiger']->id, 'rental_item_id' => optional($rentalItemRENT001_Tenda)->id, 'user_id' => $user->id, 'source' => 'rental', 'quantity_change' => -1, 'related_table' => 'rentals', 'related_id' => $rentals['RENT001']->id, 'notes' => 'Tenda dome dipinjam untuk rental RENT001', 'created_at' => now()->subDays(5), 'updated_at' => now()->subDays(5)],
            ['uuid' => Uuid::uuid7(), 'item_id' => $items['Tenda Dome 4 Orang Eiger']->id, 'rental_item_id' => null, 'user_id' => $user->id, 'source' => 'return', 'quantity_change' => 1, 'related_table' => 'rentals', 'related_id' => $rentals['RENT001']->id, 'notes' => 'Tenda dome dikembalikan dari rental RENT001', 'created_at' => now()->subDays(4), 'updated_at' => now()->subDays(4)],
            ['uuid' => Uuid::uuid7(), 'item_id' => Item::where('name', 'Carrier 60L Deuter')->value('id'), 'rental_item_id' => optional($rentalItemRENT002_Carrier)->id, 'user_id' => $user->id, 'source' => 'rental', 'quantity_change' => -1, 'related_table' => 'rentals', 'related_id' => $rentals['RENT002']->id, 'notes' => 'Carrier 60L dipinjam untuk rental RENT002', 'created_at' => now()->subDays(3), 'updated_at' => now()->subDays(3)],
            ['uuid' => Uuid::uuid7(), 'item_id' => $items['Kompor Portable Arei']->id, 'rental_item_id' => optional($rentalItemRENT003_Kompor)->id, 'user_id' => $user->id, 'source' => 'rental', 'quantity_change' => -1, 'related_table' => 'rentals', 'related_id' => $rentals['RENT003']->id, 'notes' => 'Kompor portable dipinjam untuk rental RENT003', 'created_at' => now()->subDays(7), 'updated_at' => now()->subDays(7)],
            ['uuid' => Uuid::uuid7(), 'item_id' => $items['Kompor Portable Arei']->id, 'rental_item_id' => null, 'user_id' => $user->id, 'source' => 'return', 'quantity_change' => 1, 'related_table' => 'rentals', 'related_id' => $rentals['RENT003']->id, 'notes' => 'Kompor portable dikembalikan dari rental RENT003', 'created_at' => now()->subDays(6), 'updated_at' => now()->subDays(6)],
            ['uuid' => Uuid::uuid7(), 'item_id' => $items['Sleeping Bag Deuter -10°C']->id, 'rental_item_id' => null, 'user_id' => $user->id, 'source' => 'adjustment', 'quantity_change' => 2, 'related_table' => null, 'related_id' => null, 'notes' => 'Adjustment: Stok koreksi sleeping bag (stock opname)', 'created_at' => now()->subDays(2), 'updated_at' => now()->subDays(2)],
            ['uuid' => Uuid::uuid7(), 'item_id' => $items['Tenda Dome 4 Orang Eiger']->id, 'rental_item_id' => null, 'user_id' => $user->id, 'source' => 'manual', 'quantity_change' => -2, 'related_table' => null, 'related_id' => null, 'notes' => 'Manual adjustment: 2 tenda dihapus dari stok (kerusakan)', 'created_at' => now()->subDays(1), 'updated_at' => now()->subDays(1)],
        ]);
    }
}
