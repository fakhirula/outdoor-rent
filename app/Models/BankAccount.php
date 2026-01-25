<?php

namespace App\Models;

use App\Models\Concerns\GeneratesUuid;
use Illuminate\Database\Eloquent\Model;

class BankAccount extends Model
{
    use GeneratesUuid;

    protected $table = 'bank_accounts';
    protected $guarded = [];
}
