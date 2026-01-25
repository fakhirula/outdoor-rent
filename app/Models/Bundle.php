<?php

namespace App\Models;

use App\Models\Concerns\GeneratesUuid;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Bundle extends Model
{
    use SoftDeletes, GeneratesUuid;

    protected $table = 'bundles';
    protected $guarded = [];

    public function items()
    {
        return $this->belongsToMany(Item::class, 'bundle_items')
            ->withPivot('quantity')
            ->withTimestamps();
    }

    public function rentalBundles()
    {
        return $this->hasMany(RentalBundle::class);
    }
}
