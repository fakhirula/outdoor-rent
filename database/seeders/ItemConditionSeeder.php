<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Ramsey\Uuid\Uuid;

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

        foreach ($conditions as $condition) {
            DB::table('rental_items')
                ->where('rental_id', $condition['rental_id'])
                ->where('item_id', $condition['item_id'])
                ->update([
                    'condition_out' => $condition['condition_out'],
                    'condition_in' => $condition['condition_in'],
                    'condition_notes' => $condition['condition_notes'],
                    'updated_at' => now(),
                ]);
        }
    }
}
