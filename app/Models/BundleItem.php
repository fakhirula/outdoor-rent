<?php

namespace App\Models;

use App\Models\Concerns\GeneratesUuid;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class BundleItem extends Model
{
    use SoftDeletes, GeneratesUuid;

    protected $table = 'bundle_items';
    protected $guarded = [];

    public function bundle()
    {
        return $this->belongsTo(Bundle::class);
    }

    public function item()
    {
        return $this->belongsTo(Item::class);
    }
}
