<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Bundle;
use App\Models\BundleItem;
use App\Models\RentalBundle;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class BundleController extends Controller
{
    /**
     * Display a listing of bundles.
     */
    public function index(Request $request)
    {
        $query = Bundle::with('items')->orderBy('created_at', 'desc');

        if ($request->has('status')) {
            $query->where('status', $request->status);
        }

        return response()->json($query->paginate(15));
    }

    /**
     * Store a newly created bundle.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'price_per_day' => 'required|numeric|min:0',
            'status' => ['nullable', Rule::in(['active', 'inactive'])],
            'items' => 'nullable|array',
            'items.*.item_id' => 'required_with:items|exists:items,id',
            'items.*.quantity' => 'required_with:items|integer|min:1',
        ]);

        $bundleData = [
            'name' => $validated['name'],
            'description' => $validated['description'] ?? null,
            'price_per_day' => $validated['price_per_day'],
            'status' => $validated['status'] ?? 'active',
        ];

        $bundle = Bundle::create($bundleData);

        // Add items to bundle
        if (!empty($validated['items'])) {
            foreach ($validated['items'] as $item) {
                BundleItem::create([
                    'bundle_id' => $bundle->id,
                    'item_id' => $item['item_id'],
                    'quantity' => $item['quantity'],
                ]);
            }
        }

        return response()->json($bundle->load('items'), 201);
    }

    /**
     * Display the specified bundle.
     */
    public function show(Bundle $bundle)
    {
        return response()->json($bundle->load('items'));
    }

    /**
     * Update the specified bundle.
     */
    public function update(Request $request, Bundle $bundle)
    {
        $validated = $request->validate([
            'name' => 'nullable|string|max:255',
            'description' => 'nullable|string',
            'price_per_day' => 'nullable|numeric|min:0',
            'status' => ['nullable', Rule::in(['active', 'inactive'])],
        ]);

        $bundle->update(array_filter($validated));

        return response()->json($bundle->load('items'));
    }

    /**
     * Remove the specified bundle.
     */
    public function destroy(Bundle $bundle)
    {
        $bundle->delete();

        return response()->json(['message' => 'Bundle deleted successfully']);
    }

    /**
     * Add items to a bundle.
     */
    public function addItems(Request $request, Bundle $bundle)
    {
        $validated = $request->validate([
            'items' => 'required|array',
            'items.*.item_id' => 'required|exists:items,id',
            'items.*.quantity' => 'required|integer|min:1',
        ]);

        foreach ($validated['items'] as $item) {
            BundleItem::updateOrCreate(
                ['bundle_id' => $bundle->id, 'item_id' => $item['item_id']],
                ['quantity' => $item['quantity']]
            );
        }

        return response()->json($bundle->load('items'));
    }

    /**
     * Remove item from bundle.
     */
    public function removeItem(Bundle $bundle, $itemId)
    {
        BundleItem::where('bundle_id', $bundle->id)
            ->where('item_id', $itemId)
            ->delete();

        return response()->json($bundle->load('items'));
    }
}
