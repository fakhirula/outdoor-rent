<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class RentalCoupon extends Model
{
    protected $table = 'rental_coupons';
    protected $guarded = [];

    public function rental()
    {
        return $this->belongsTo(Rental::class);
    }

    public function coupon()
    {
        return $this->belongsTo(Coupon::class);
    }
}
