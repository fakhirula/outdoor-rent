<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Item;
use App\Models\Rental;
use App\Models\RentalItem;
use App\Models\Coupon;
use App\Models\RentalCoupon;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;

class RentalController extends Controller
{
    public function index(Request $request)
    {
        $rentals = Rental::with(['rentalItems.item', 'rentalCoupons.coupon'])
            ->where('user_id', $request->user()->id)
            ->latest()
            ->get();

        return response()->json(['success' => true, 'data' => $rentals]);
    }

    public function show($id, Request $request)
    {
        $rental = Rental::with(['rentalItems.item', 'rentalCoupons.coupon'])
            ->where('user_id', $request->user()->id)
            ->findOrFail($id);

        return response()->json(['success' => true, 'data' => $rental]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'rental_date' => 'required|date',
            'return_due_date' => 'required|date|after_or_equal:rental_date',
            'items' => 'required|array|min:1',
            'items.*.item_id' => 'required|exists:items,id',
            'items.*.quantity' => 'required|integer|min:1',
            'coupon_code' => 'nullable|string',
            'notes' => 'nullable|string',
        ]);

        return DB::transaction(function () use ($request) {
            $user = $request->user();
            $rental_code = strtoupper('RNT-' . Str::random(8));
            $total_price = 0;
            $days = Carbon::parse($request->rental_date)->diffInDays(Carbon::parse($request->return_due_date)) ?: 1;

            $rental = Rental::create([
                'user_id' => $user->id,
                'rental_code' => $rental_code,
                'rental_date' => $request->rental_date,
                'return_due_date' => $request->return_due_date,
                'total_price' => 0,
                'discount_total' => 0,
                'grand_total' => 0,
                'status' => 'pending',
                'payment_status' => 'unpaid',
                'notes' => $request->notes,
            ]);

            foreach ($request->items as $input) {
                $item = Item::findOrFail($input['item_id']);
                $price = $item->rental_price_per_day * $input['quantity'] * $days;
                RentalItem::create([
                    'rental_id' => $rental->id,
                    'item_id' => $item->id,
                    'quantity' => $input['quantity'],
                    'price_per_day' => $item->rental_price_per_day,
                    'total_price' => $price,
                ]);
                $total_price += $price;

                // Kurangi stok tersedia
                $item->decrement('quantity_available', $input['quantity']);
            }

            $discount_value = 0;
            if ($request->coupon_code) {
                $coupon = Coupon::where('code', $request->coupon_code)
                    ->where('status', 'active')
                    ->where('start_date', '<=', now())
                    ->where('end_date', '>=', now())
                    ->first();

                if ($coupon) {
                    $discount_value = $coupon->type === 'percentage'
                        ? ($coupon->value / 100) * $total_price
                        : $coupon->value;

                    RentalCoupon::create([
                        'rental_id' => $rental->id,
                        'coupon_id' => $coupon->id,
                        'discount_value' => $discount_value,
                    ]);
                }
            }

            $rental->update([
                'total_price' => $total_price,
                'discount_total' => $discount_value,
                'grand_total' => max($total_price - $discount_value, 0),
            ]);

            return response()->json(['success' => true, 'data' => $rental->load('rentalItems.item', 'rentalCoupons.coupon')]);
        });
    }
}
