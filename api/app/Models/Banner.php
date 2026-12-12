<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

/** Home page hero banner, uploaded from Admin > Banners. */
class Banner extends Model
{
    protected $guarded = [];

    protected function casts(): array
    {
        return ['active' => 'boolean'];
    }
}
