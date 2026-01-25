<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\InventoryMovement;
use Illuminate\Http\Request;

class InventoryMovementController extends Controller
{
    /**
     * Display a listing of inventory movements (read-only audit trail).
     */
    public function index(Request $request)
    {
        $query = InventoryMovement::with(['item', 'rentalItem', 'user'])
            ->orderBy('created_at', 'desc');

        // Filter by item
        if ($request->has('item_id')) {
            $query->where('item_id', $request->item_id);
        }

        // Filter by source
        if ($request->has('source')) {
            $query->where('source', $request->source);
        }

        // Filter by date range
        if ($request->has('from_date') && $request->has('to_date')) {
            $query->whereBetween('created_at', [
                $request->from_date . ' 00:00:00',
                $request->to_date . ' 23:59:59',
            ]);
        }

        // Filter by user who made the movement
        if ($request->has('user_id')) {
            $query->where('user_id', $request->user_id);
        }

        return response()->json($query->paginate(20));
    }

    /**
     * Display the specified inventory movement.
     */
    public function show(InventoryMovement $inventoryMovement)
    {
        return response()->json($inventoryMovement->load(['item', 'rentalItem', 'user']));
    }

    /**
     * Get inventory movement summary for an item.
     */
    public function itemSummary(Request $request)
    {
        $itemId = $request->query('item_id');

        if (!$itemId) {
            return response()->json(['error' => 'item_id is required'], 400);
        }

        $movements = InventoryMovement::where('item_id', $itemId)
            ->orderBy('created_at', 'desc')
            ->with(['user', 'rentalItem'])
            ->paginate(20);

        return response()->json($movements);
    }

    /**
     * Get inventory movement statistics for a period.
     */
    public function statistics(Request $request)
    {
        $validated = $request->validate([
            'from_date' => 'nullable|date_format:Y-m-d',
            'to_date' => 'nullable|date_format:Y-m-d',
            'item_id' => 'nullable|exists:items,id',
        ]);

        $query = InventoryMovement::query();

        if (!empty($validated['from_date']) && !empty($validated['to_date'])) {
            $query->whereBetween('created_at', [
                $validated['from_date'] . ' 00:00:00',
                $validated['to_date'] . ' 23:59:59',
            ]);
        }

        if (!empty($validated['item_id'])) {
            $query->where('item_id', $validated['item_id']);
        }

        $stats = [
            'total_movements' => $query->count(),
            'by_source' => $query->groupBy('source')
                ->selectRaw('source, COUNT(*) as count, SUM(quantity_change) as total_quantity')
                ->get(),
            'net_quantity_change' => $query->sum('quantity_change'),
        ];

        return response()->json($stats);
    }
}
