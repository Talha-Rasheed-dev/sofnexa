<?php

use App\Models\Setting;

if (! function_exists('s')) {
    function s(string $key, $default = null)
    {
        try {
            $v = Setting::all_()[$key] ?? null;
        } catch (\Throwable $e) {
            $v = null;
        }
        return ($v === null || $v === '') ? $default : $v;
    }
}

if (! function_exists('money')) {
    function money($n): string
    {
        return 'Rs. ' . number_format((float) $n);
    }
}

if (! function_exists('img')) {
    function img(?string $path, string $fallback = 'assets/img/og-default.jpg'): string
    {
        if (! $path) return asset($fallback);
        return str_starts_with($path, 'http') ? $path : asset($path);
    }
}

if (! function_exists('wa_link')) {
    function wa_link(string $text = ''): string
    {
        $n = preg_replace('/\D/', '', s('whatsapp', '03187428640'));
        if (str_starts_with($n, '0')) $n = '92' . substr($n, 1);
        return 'https://wa.me/' . $n . ($text ? '?text=' . rawurlencode($text) : '');
    }
}

if (! function_exists('ld_json')) {
    /** JSON-LD script tag; keys written as "~type" become "@type" (Blade treats "@" as a directive). */
    function ld_json(array $data): string
    {
        $fix = function ($v) use (&$fix) {
            if (! is_array($v)) return $v;
            $o = [];
            foreach ($v as $k => $x) $o[is_string($k) && $k[0] === '~' ? '@' . substr($k, 1) : $k] = $fix($x);
            return $o;
        };
        $json = json_encode(['@context' => 'https://schema.org'] + $fix($data), JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_HEX_TAG);
        return '<script type="application/ld+json">' . $json . '</script>';
    }
}

if (! function_exists('intl_phone')) {
    /** Pakistani number in +92 format: 0320 3689973 -> +923203689973 */
    function intl_phone(?string $n): string
    {
        $d = preg_replace('/\D/', '', (string) $n);
        if ($d === '') return '';
        if (str_starts_with($d, '0')) return '+92' . substr($d, 1);
        return '+' . $d;
    }
}

if (! function_exists('store_image')) {
    /**
     * Saves an uploaded image to public/uploads. JPG/PNG/WebP are resized (max width) and saved as WebP
     * when GD supports it; anything else (SVG, GIF, no GD) is stored as-is. Returns the public path.
     */
    function store_image(\Illuminate\Http\UploadedFile $file, int $maxWidth = 1600): string
    {
        $dir = public_path('uploads');
        if (! is_dir($dir)) mkdir($dir, 0755, true);
        $base = uniqid();
        $ext = strtolower($file->getClientOriginalExtension());

        if (function_exists('imagewebp') && in_array($ext, ['jpg', 'jpeg', 'png', 'webp'], true)) {
            try {
                $src = match ($ext) {
                    'png' => imagecreatefrompng($file->getRealPath()),
                    'webp' => imagecreatefromwebp($file->getRealPath()),
                    default => imagecreatefromjpeg($file->getRealPath()),
                };
                if ($src) {
                    $w = imagesx($src);
                    $h = imagesy($src);
                    if ($w > $maxWidth) {
                        $nh = (int) round($h * $maxWidth / $w);
                        $dst = imagecreatetruecolor($maxWidth, $nh);
                        imagealphablending($dst, false);
                        imagesavealpha($dst, true);
                        imagecopyresampled($dst, $src, 0, 0, 0, 0, $maxWidth, $nh, $w, $h);
                        $src = $dst;
                    } else {
                        imagepalettetotruecolor($src);
                        imagealphablending($src, false);
                        imagesavealpha($src, true);
                    }
                    if (imagewebp($src, $dir . '/' . $base . '.webp', 80)) {
                        return 'uploads/' . $base . '.webp';
                    }
                }
            } catch (\Throwable $e) {
                // fall through to plain move
            }
        }

        $file->move($dir, $base . '.' . ($ext ?: 'bin'));
        return 'uploads/' . $base . '.' . ($ext ?: 'bin');
    }
}
