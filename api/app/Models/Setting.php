<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Cache;

class Setting extends Model
{
    protected $primaryKey = 'key';
    public $incrementing = false;
    public $timestamps = false;
    protected $keyType = 'string';
    protected $guarded = [];

    private static ?array $memo = null;

    /** All settings, memoised per request on top of the persistent cache (s() is called many times per page). */
    public static function all_(): array
    {
        return self::$memo ??= Cache::rememberForever('settings', fn () => static::pluck('value', 'key')->all());
    }

    public static function put(string $key, ?string $value): void
    {
        static::updateOrCreate(['key' => $key], ['value' => $value]);
        Cache::forget('settings');
        self::$memo = null;
    }
}
