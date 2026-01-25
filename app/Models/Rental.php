<?php

namespace App\Models;

use App\Models\Concerns\GeneratesUuid;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Rental extends Model
{
    use SoftDeletes, GeneratesUuid;

    protected $table = 'rentals';
    protected $guarded = [];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function rentalItems()
    {
        return $this->hasMany(RentalItem::class);
    }

    public function rentalCoupons()
    {
        return $this->hasMany(RentalCoupon::class);
    }

    public function reservations()
    {
        return $this->hasMany(Reservation::class);
    }

    public function rentalBundles()
    {
        return $this->hasMany(RentalBundle::class);
    }
}
