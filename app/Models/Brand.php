<?php

namespace App\Models;

use App\Models\Concerns\GeneratesUuid;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Brand extends Model
{
    use GeneratesUuid, SoftDeletes;

    protected $table = 'brands';
    protected $guarded = [];

    public function items()
    {
        return $this->hasMany(Item::class);
    }
}
