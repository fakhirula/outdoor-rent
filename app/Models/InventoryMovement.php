<?php

namespace App\Models;

use App\Models\Concerns\GeneratesUuid;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class InventoryMovement extends Model
{
    use SoftDeletes, GeneratesUuid;

    protected $table = 'inventory_movements';
    protected $guarded = [];

    public function item()
    {
        return $this->belongsTo(Item::class);
    }

    public function rentalItem()
    {
        return $this->belongsTo(RentalItem::class);
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
