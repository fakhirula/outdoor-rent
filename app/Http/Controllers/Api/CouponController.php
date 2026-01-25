<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Coupon;
use Carbon\Carbon;
use Illuminate\Http\Request;

class CouponController extends Controller
{
    public function index()
    {
        $coupons = Coupon::orderBy('created_at', 'desc')->get();

        return response()->json([
            'success' => true,
            'data' => $coupons,
        ]);
    }

    public function show($id)
    {
        $coupon = Coupon::findOrFail($id);

        return response()->json([
            'success' => true,
            'data' => $coupon,
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'code' => 'required|string|unique:coupons,code',
            'type' => 'required|in:percentage,fixed',
            'value' => 'required|numeric|min:0',
            'description' => 'nullable|string',
            'applicable_to' => 'nullable|string',
            'applicable_id' => 'nullable|integer',
            'start_date' => 'required|date',
            'end_date' => 'required|date|after_or_equal:start_date',
            'minimum_rental_days' => 'nullable|integer|min:1',
            'max_usage' => 'nullable|integer|min:1',
            'status' => 'nullable|in:active,inactive',
        ]);

        $coupon = Coupon::create([
            'code' => $request->code,
            'type' => $request->type,
            'value' => $request->value,
            'description' => $request->description,
            'applicable_to' => $request->applicable_to,
            'applicable_id' => $request->applicable_id,
            'start_date' => $request->start_date,
            'end_date' => $request->end_date,
            'minimum_rental_days' => $request->minimum_rental_days,
            'max_usage' => $request->max_usage,
            'status' => $request->status ?? 'active',
            'current_usage' => 0,
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Coupon created successfully',
            'data' => $coupon,
        ], 201);
    }

    public function update(Request $request, $id)
    {
        $coupon = Coupon::findOrFail($id);

        $request->validate([
            'code' => 'sometimes|string|unique:coupons,code,' . $id,
            'type' => 'sometimes|in:percentage,fixed',
            'value' => 'sometimes|numeric|min:0',
            'description' => 'nullable|string',
            'applicable_to' => 'nullable|string',
            'applicable_id' => 'nullable|integer',
            'start_date' => 'sometimes|date',
            'end_date' => 'sometimes|date|after_or_equal:start_date',
            'minimum_rental_days' => 'nullable|integer|min:1',
            'max_usage' => 'nullable|integer|min:1',
            'status' => 'sometimes|in:active,inactive',
        ]);

        $coupon->update($request->only([
            'code', 'type', 'value', 'description', 'applicable_to', 'applicable_id',
            'start_date', 'end_date', 'minimum_rental_days', 'max_usage', 'status'
        ]));

        return response()->json([
            'success' => true,
            'message' => 'Coupon updated successfully',
            'data' => $coupon,
        ]);
    }

    public function destroy($id)
    {
        $coupon = Coupon::findOrFail($id);
        $coupon->delete();

        return response()->json([
            'success' => true,
            'message' => 'Coupon deleted successfully',
        ]);
    }

    public function check(Request $request)
    {
        $request->validate([
            'code' => 'required|string',
        ]);

        $coupon = Coupon::where('code', $request->code)
            ->where('status', 'active')
            ->where('start_date', '<=', Carbon::now())
            ->where('end_date', '>=', Carbon::now())
            ->first();

        if (!$coupon) {
            return response()->json([
                'success' => false,
                'message' => 'Kupon tidak valid atau telah kedaluwarsa',
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $coupon,
        ]);
    }
}
