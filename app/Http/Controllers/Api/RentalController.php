<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Item;
use App\Models\Rental;
use App\Models\RentalItem;
use App\Models\Coupon;
use App\Models\RentalCoupon;
use App\Models\Reservation;
use App\Models\InventoryMovement;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;
use Illuminate\Validation\ValidationException;
use Ramsey\Uuid\Uuid;

class RentalController extends Controller
{
    public function index(Request $request)
    {
        $rentals = Rental::with(['rentalItems.item.brand', 'rentalItems.item.category', 'rentalCoupons.coupon'])
            ->where('user_id', $request->user()->id)
            ->latest()
            ->get();

        return response()->json(['success' => true, 'data' => $rentals]);
    }

    public function show($id, Request $request)
    {
        $rental = Rental::with(['rentalItems.item.brand', 'rentalItems.item.category', 'rentalCoupons.coupon'])
            ->where('user_id', $request->user()->id)
            ->findOrFail($id);

        return response()->json(['success' => true, 'data' => $rental]);
    }

    public function showByUuid(string $uuid, Request $request)
    {
        $rental = Rental::with(['rentalItems.item.brand', 'rentalItems.item.category', 'rentalCoupons.coupon'])
            ->where('user_id', $request->user()->id)
            ->where('uuid', $uuid)
            ->firstOrFail();

        return response()->json(['success' => true, 'data' => $rental]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'rental_date' => 'required|date',
            'return_due_date' => 'required|date|after_or_equal:rental_date',
            'items' => 'required|array|min:1',
            'items.*.item_id' => 'required_without:items.*.item_uuid|exists:items,id',
            'items.*.item_uuid' => 'required_without:items.*.item_id|string',
            'items.*.quantity' => 'required|integer|min:1',
            'coupon_code' => 'nullable|string',
            'notes' => 'nullable|string',
        ]);

        return DB::transaction(function () use ($request) {
            $user = $request->user();
            $rental_code = strtoupper('RNT-' . Str::random(8));
            $total_price = 0;
            $rentalStart = Carbon::parse($request->rental_date);
            $rentalEnd = Carbon::parse($request->return_due_date);
            $days = $rentalStart->diffInDays($rentalEnd) ?: 1;

            // Cek ketersediaan stok per item untuk periode yang diminta.
            // CATATAN: Hanya cek ketersediaan, jangan deduct inventory dulu
            $preparedItems = [];
            foreach ($request->items as $input) {
                $item = null;
                if (isset($input['item_id'])) {
                    $item = Item::lockForUpdate()->findOrFail($input['item_id']);
                } elseif (isset($input['item_uuid'])) {
                    $item = Item::lockForUpdate()->where('uuid', $input['item_uuid'])->firstOrFail();
                } else {
                    throw ValidationException::withMessages([
                        'items' => 'Item identifier is required (id or uuid).',
                    ]);
                }

                if ($item->status !== 'available') {
                    throw ValidationException::withMessages([
                        'items' => "Item {$item->name} sedang tidak tersedia.",
                    ]);
                }

                // Hanya hitung yang CONFIRMED, bukan unpaid
                $reservedFromRentals = RentalItem::where('item_id', $item->id)
                    ->whereHas('rental', function ($query) use ($rentalStart, $rentalEnd) {
                        $query->whereIn('status', ['confirmed', 'ongoing', 'late', 'completed'])
                            ->where(function ($query) use ($rentalStart, $rentalEnd) {
                                $query->whereBetween('rental_date', [$rentalStart, $rentalEnd])
                                    ->orWhereBetween('return_due_date', [$rentalStart, $rentalEnd])
                                    ->orWhere(function ($query) use ($rentalStart, $rentalEnd) {
                                        $query->where('rental_date', '<=', $rentalStart)
                                            ->where('return_due_date', '>=', $rentalEnd);
                                    });
                            });
                    })
                    ->sum('quantity');

                $reservedFromReservations = Reservation::where('item_id', $item->id)
                    ->whereIn('status', ['pending', 'confirmed'])
                    ->where(function ($query) use ($rentalStart, $rentalEnd) {
                        $query->whereBetween('start_at', [$rentalStart, $rentalEnd])
                            ->orWhereBetween('end_at', [$rentalStart, $rentalEnd])
                            ->orWhere(function ($query) use ($rentalStart, $rentalEnd) {
                                $query->where('start_at', '<=', $rentalStart)
                                    ->where('end_at', '>=', $rentalEnd);
                            });
                    })
                    ->sum('quantity');

                $totalReserved = $reservedFromRentals + $reservedFromReservations;
                $availableQty = max($item->quantity_available - $totalReserved, 0);

                if ($availableQty < $input['quantity']) {
                    throw ValidationException::withMessages([
                        'items' => "Kuantitas {$item->name} tidak cukup. Tersedia {$availableQty}, diminta {$input['quantity']}.",
                    ]);
                }

                $preparedItems[] = [
                    'item' => $item,
                    'quantity' => $input['quantity'],
                ];
            }

            // STEP 1: Create Rental dengan status 'unpaid' (belum bayar)
            $rental = Rental::create([
                'user_id' => $user->id,
                'rental_code' => $rental_code,
                'rental_date' => $request->rental_date,
                'return_due_date' => $request->return_due_date,
                'total_price' => 0,
                'discount_total' => 0,
                'grand_total' => 0,
                'status' => 'unpaid',
                'notes' => $request->notes,
            ]);

            // STEP 2: Create RentalItems (tapi JANGAN deduct inventory dulu)
            foreach ($preparedItems as $prepared) {
                $item = $prepared['item'];
                $price = $item->rental_price_per_day * $prepared['quantity'] * $days;
                RentalItem::create([
                    'rental_id' => $rental->id,
                    'item_id' => $item->id,
                    'quantity' => $prepared['quantity'],
                    'price_per_day' => $item->rental_price_per_day,
                    'total_price' => $price,
                ]);
                $total_price += $price;
            }

            // STEP 3: Apply coupon if provided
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

            // STEP 4: Update rental dengan total price
            $rental->update([
                'total_price' => $total_price,
                'discount_total' => $discount_value,
                'grand_total' => max($total_price - $discount_value, 0),
            ]);

            return response()->json([
                'success' => true,
                'message' => 'Pesanan dibuat. Silahkan lakukan pembayaran untuk mengkonfirmasi.',
                'data' => $rental->load('rentalItems.item.brand', 'rentalItems.item.category', 'rentalCoupons.coupon')
            ]);
        });
    }

    /**
     * Confirm rental setelah payment terverifikasi
     * Dijalankan saat payment dikonfirmasi oleh admin
     */
    public function confirm(string $uuid, Request $request)
    {
        return DB::transaction(function () use ($uuid, $request) {
            $rental = Rental::where('uuid', $uuid)
                ->where('user_id', $request->user()->id)
                ->firstOrFail();

            if ($rental->status !== 'unpaid') {
                throw ValidationException::withMessages([
                    'rental' => 'Rental sudah dikonfirmasi atau dibatalkan.',
                ]);
            }

            // Update status menjadi confirmed
            $rental->update(['status' => 'confirmed']);

            // STEP 1: Deduct inventory untuk setiap item
            $rentalStart = Carbon::parse($rental->rental_date);
            $rentalEnd = Carbon::parse($rental->return_due_date);

            foreach ($rental->rentalItems as $rentalItem) {
                $item = $rentalItem->item;
                $quantity = $rentalItem->quantity;

                // Deduct quantity_available
                $item->decrement('quantity_available', $quantity);

                // Log inventory movement
                InventoryMovement::create([
                    'item_id' => $item->id,
                    'type' => 'out',
                    'quantity' => $quantity,
                    'notes' => "Rental dikonfirmasi: {$rental->rental_code}",
                ]);

                // Create reservation untuk anti-overlap
                Reservation::create([
                    'item_id' => $item->id,
                    'user_id' => $rental->user_id,
                    'rental_id' => $rental->id,
                    'reservation_date' => $rental->rental_date,
                    'notes' => "Rental {$rental->rental_code}",
                    'status' => 'confirmed',
                ]);
            }

            return response()->json([
                'success' => true,
                'message' => 'Rental berhasil dikonfirmasi. Inventory sudah diupdate.',
                'data' => $rental->load('rentalItems.item.brand', 'rentalItems.item.category', 'rentalCoupons.coupon')
            ]);
        });
    }
}

