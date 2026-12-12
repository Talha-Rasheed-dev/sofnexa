<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Setting;
use App\Support\Admin;
use Illuminate\Http\Request;

class SettingsController extends Controller
{
    public function show()
    {
        $values = [];
        foreach (Admin::settings() as $fields) {
            foreach ($fields as $key => $f) $values[$key] = s($key);
        }
        return response()->json(['groups' => Admin::settings(), 'values' => $values]);
    }

    public function update(Request $r)
    {
        foreach (Admin::settings() as $fields) {
            foreach ($fields as $key => [$label, $type]) {
                if ($type === 'image') {
                    if ($r->hasFile($key)) {
                        $r->validate([$key => 'image|max:4096']);
                        Setting::put($key, store_image($r->file($key), $key === 'og_image' ? 1200 : 1600));
                    }
                } elseif ($r->has($key)) {
                    Setting::put($key, $r->input($key));
                }
            }
        }
        return response()->json(['message' => 'Settings saved.']);
    }
}
