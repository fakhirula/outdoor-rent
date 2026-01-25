<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Ramsey\Uuid\Uuid;
use App\Models\Rental;
use App\Models\Item;

class ItemConditionSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $conditions = [
            [
                'rental_id' => 1,
                'item_id' => 1,
                'condition_out' => 'good',
                'condition_in' => 'good',
                'condition_notes' => 'Dibersihkan sebelum kirim',
            ],
            [
                'rental_id' => 2,
                'item_id' => 2,
                'condition_out' => 'very_good',
                'condition_in' => null,
                'condition_notes' => 'Disanitasi, ada noda kecil di tali bahu',
            ],
            [
                'rental_id' => 3,
                'item_id' => 3,
                'condition_out' => 'needs_cleaning',
                'condition_in' => 'good',
                'condition_notes' => 'Kembali lengkap, sedikit jelaga dibersihkan',
            ],
        ];

        // Map rental codes to IDs to avoid brittle numeric references
        $rentalMap = Rental::whereIn('rental_code', ['RENT001','RENT002','RENT003'])
            ->get()
            ->keyBy('rental_code');
        $itemMap = Item::whereIn('name', [
            'Tenda Dome 4 Orang Eiger',
            'Tenda Ultralight 2P Consina',
            'Tenda Family 6P The North Face',
        ])->get()->keyBy('name');

        $pairs = [
            ['rental' => 'RENT001', 'item' => 'Tenda Dome 4 Orang Eiger'],
            ['rental' => 'RENT002', 'item' => 'Tenda Ultralight 2P Consina'],
            ['rental' => 'RENT003', 'item' => 'Tenda Family 6P The North Face'],
        ];

        foreach ($pairs as $idx => $pair) {
            $condition = $conditions[$idx];
            DB::table('rental_items')
                ->where('rental_id', $rentalMap[$pair['rental']]->id)
                ->where('item_id', $itemMap[$pair['item']]->id)
                ->update([
                    'condition_out' => $condition['condition_out'],
                    'condition_in' => $condition['condition_in'],
                    'condition_notes' => $condition['condition_notes'],
                    'updated_at' => now(),
                ]);
        }
    }
}
