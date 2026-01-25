<?php

namespace App\Models;

use App\Models\Concerns\GeneratesUuid;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class RentalBundle extends Model
{
    use SoftDeletes, GeneratesUuid;

    protected $table = 'rental_bundles';
    protected $guarded = [];

    public function rental()
    {
        return $this->belongsTo(Rental::class);
    }

    public function bundle()
    {
        return $this->belongsTo(Bundle::class);
    }
}
