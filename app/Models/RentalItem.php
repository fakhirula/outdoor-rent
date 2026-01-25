<?php

namespace App\Models;

use App\Models\Concerns\GeneratesUuid;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class RentalItem extends Model
{
    use SoftDeletes, GeneratesUuid;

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

    public function inventoryMovements()
    {
        return $this->hasMany(InventoryMovement::class);
    }
}
