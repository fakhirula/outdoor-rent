<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class RentalItem extends Model
{
    protected $table = 'rental_items';
    protected $guarded = [];

    public function item()
    {
        return $this->belongsTo(Item::class);
    }

    public function rental()
    {
        return $this->belongsTo(Rental::class);
    }
}
