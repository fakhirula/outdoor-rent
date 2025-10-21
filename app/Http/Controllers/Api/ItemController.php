<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Item;
use Illuminate\Http\Request;

class ItemController extends Controller
{
    public function index()
    {
        $items = Item::with('category')
            ->where('status', 'available')
            ->get();

        return response()->json([
            'success' => true,
            'data' => $items
        ]);
    }

    public function show($id)
    {
        $item = Item::with('category')->findOrFail($id);

        return response()->json([
            'success' => true,
            'data' => $item
        ]);
    }
}
