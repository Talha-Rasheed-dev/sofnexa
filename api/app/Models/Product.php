<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    protected $guarded = [];

    public function getRouteKeyName(): string
    {
        return 'slug';
    }

    public function plansList(): array
    {
        return collect(preg_split('/\r?\n/', (string) $this->license_plans))->map(fn ($l) => array_pad(array_map('trim', explode('|', $l)), 3, ''))->filter(fn ($p) => $p[0] !== '')->values()->all();
    }
}

