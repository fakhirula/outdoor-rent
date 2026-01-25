<?php

namespace App\Models;

use App\Models\Concerns\GeneratesUuid;
use Illuminate\Database\Eloquent\Model;

class Category extends Model
{
    use GeneratesUuid;

    protected $table = 'categories';
    protected $guarded = [];
}
