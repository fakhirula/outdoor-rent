<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\BankAccountController;
use App\Http\Controllers\Api\BrandController;
use App\Http\Controllers\Api\BundleController;
use App\Http\Controllers\Api\CategoryController;
use App\Http\Controllers\Api\CouponController;
use App\Http\Controllers\Api\InventoryMovementController;
use App\Http\Controllers\Api\ItemController;
use App\Http\Controllers\Api\PaymentController;
use App\Http\Controllers\Api\RentalController;
use App\Http\Controllers\Api\ReservationController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::prefix('v1')->group(function () {
    Route::post('/register', [AuthController::class, 'register']);
    Route::post('/login', [AuthController::class, 'login']);

    // Public endpoints - no auth required
    Route::get('/categories', [CategoryController::class, 'index']);
    
    Route::get('/brands', [BrandController::class, 'index']);
    Route::get('/brands/{id}', [BrandController::class, 'show']);
    Route::get('/brands/uuid/{uuid}', [BrandController::class, 'showByUuid']);

    Route::get('/items', [ItemController::class, 'index']);
    Route::get('/items/{id}', [ItemController::class, 'show']);
    Route::get('/items/uuid/{uuid}', [ItemController::class, 'showByUuid']);

    // Protected endpoints - auth:sanctum required
    Route::middleware('auth:sanctum')->group(function () {
        Route::get('/me', [AuthController::class, 'me']);
        Route::post('/logout', [AuthController::class, 'logout']);

        Route::post('/coupons/check', [CouponController::class, 'check']);

        // Coupons CRUD (Admin only)
        Route::get('/coupons', [CouponController::class, 'index']);
        Route::get('/coupons/{id}', [CouponController::class, 'show']);
        Route::post('/coupons', [CouponController::class, 'store']);
        Route::put('/coupons/{id}', [CouponController::class, 'update']);
        Route::delete('/coupons/{id}', [CouponController::class, 'destroy']);

        // Brands (Admin only)
        Route::post('/brands', [BrandController::class, 'store']);
        Route::put('/brands/uuid/{uuid}', [BrandController::class, 'update']);
        Route::delete('/brands/uuid/{uuid}', [BrandController::class, 'destroy']);

        // Bundles (Admin)
        Route::get('/bundles', [BundleController::class, 'index']);
        Route::get('/bundles/{bundle}', [BundleController::class, 'show']);
        Route::post('/bundles', [BundleController::class, 'store']);
        Route::put('/bundles/{bundle}', [BundleController::class, 'update']);
        Route::delete('/bundles/{bundle}', [BundleController::class, 'destroy']);
        Route::post('/bundles/{bundle}/items', [BundleController::class, 'addItems']);
        Route::delete('/bundles/{bundle}/items/{itemId}', [BundleController::class, 'removeItem']);

        // Reservations
        Route::get('/reservations', [ReservationController::class, 'index']);
        Route::get('/reservations/{reservation}', [ReservationController::class, 'show']);
        Route::post('/reservations', [ReservationController::class, 'store']);
        Route::put('/reservations/{reservation}', [ReservationController::class, 'update']);
        Route::delete('/reservations/{reservation}', [ReservationController::class, 'destroy']);
        Route::post('/reservations/{reservation}/confirm', [ReservationController::class, 'confirm']);
        Route::post('/reservations/{reservation}/cancel', [ReservationController::class, 'cancel']);

        // Bank Accounts (Admin only)
        Route::get('/bank-accounts', [BankAccountController::class, 'index']);
        Route::post('/bank-accounts', [BankAccountController::class, 'store']);
        Route::put('/bank-accounts/{bankAccount}', [BankAccountController::class, 'update']);
        Route::delete('/bank-accounts/{bankAccount}', [BankAccountController::class, 'destroy']);
        Route::post('/bank-accounts/{bankAccount}/toggle-status', [BankAccountController::class, 'toggleStatus']);

        // Inventory Movements
        Route::get('/inventory-movements', [InventoryMovementController::class, 'index']);
        Route::get('/inventory-movements/{inventoryMovement}', [InventoryMovementController::class, 'show']);
        Route::get('/inventory-movements/item-summary', [InventoryMovementController::class, 'itemSummary']);
        Route::get('/inventory-movements/statistics', [InventoryMovementController::class, 'statistics']);
        Route::post('/inventory-movements', [InventoryMovementController::class, 'store']);

        // Rental
        Route::get('/rentals', [RentalController::class, 'index']);
        Route::get('/rentals/{id}', [RentalController::class, 'show']);
        Route::get('/rentals/uuid/{uuid}', [RentalController::class, 'showByUuid']);
        Route::post('/rentals', [RentalController::class, 'store']);
        Route::post('/rentals/uuid/{uuid}/confirm', [RentalController::class, 'confirm']);

        // Payment
        Route::get('/payments', [PaymentController::class, 'index']);
        Route::get('/payments/{id}', [PaymentController::class, 'show']);
        Route::get('/payments/uuid/{uuid}', [PaymentController::class, 'showByUuid']);
        Route::post('/payments', [PaymentController::class, 'store']);
        Route::post('/payments/uuid/{uuid}/confirm', [PaymentController::class, 'confirmPayment']);
        Route::post('/payments/uuid/{uuid}/reject', [PaymentController::class, 'rejectPayment']);
    });
});
