<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Reservation;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class ReservationController extends Controller
{
    /**
     * Display a listing of reservations.
     */
    public function index(Request $request)
    {
        $query = Reservation::with(['item', 'user', 'rental'])
            ->orderBy('start_at', 'desc');

        // Filter by status
        if ($request->has('status')) {
            $query->where('status', $request->status);
        }

        // Filter by item
        if ($request->has('item_id')) {
            $query->where('item_id', $request->item_id);
        }

        // Filter by user
        if ($request->has('user_id')) {
            $query->where('user_id', $request->user_id);
        }

        return response()->json($query->paginate(15));
    }

    /**
     * Store a newly created reservation.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'item_id' => 'required|exists:items,id',
            'user_id' => 'required|exists:users,id',
            'start_at' => 'required|date_format:Y-m-d H:i:s',
            'end_at' => 'required|date_format:Y-m-d H:i:s|after:start_at',
            'quantity' => 'required|integer|min:1',
            'status' => ['nullable', Rule::in(['pending', 'confirmed', 'cancelled', 'expired'])],
            'notes' => 'nullable|string',
        ]);

        $reservation = Reservation::create($validated);

        return response()->json($reservation->load(['item', 'user', 'rental']), 201);
    }

    /**
     * Display the specified reservation.
     */
    public function show(Reservation $reservation)
    {
        return response()->json($reservation->load(['item', 'user', 'rental']));
    }

    /**
     * Update the specified reservation.
     */
    public function update(Request $request, Reservation $reservation)
    {
        $validated = $request->validate([
            'start_at' => 'nullable|date_format:Y-m-d H:i:s',
            'end_at' => 'nullable|date_format:Y-m-d H:i:s',
            'quantity' => 'nullable|integer|min:1',
            'quantity_confirmed' => 'nullable|integer|min:0',
            'status' => ['nullable', Rule::in(['pending', 'confirmed', 'cancelled', 'expired'])],
            'notes' => 'nullable|string',
        ]);

        $reservation->update(array_filter($validated));

        return response()->json($reservation->load(['item', 'user', 'rental']));
    }

    /**
     * Remove the specified reservation.
     */
    public function destroy(Reservation $reservation)
    {
        $reservation->delete();

        return response()->json(['message' => 'Reservation deleted successfully']);
    }

    /**
     * Confirm a reservation (convert to confirmed status).
     */
    public function confirm(Reservation $reservation)
    {
        $reservation->update([
            'status' => 'confirmed',
            'quantity_confirmed' => $reservation->quantity,
        ]);

        return response()->json($reservation->load(['item', 'user', 'rental']));
    }

    /**
     * Cancel a reservation.
     */
    public function cancel(Reservation $reservation)
    {
        $reservation->update(['status' => 'cancelled']);

        return response()->json($reservation->load(['item', 'user', 'rental']));
    }
}
