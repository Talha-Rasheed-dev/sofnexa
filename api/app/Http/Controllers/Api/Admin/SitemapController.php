<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\{Page, Post, Product, Project, Service};
use App\Support\Sitemap;

class SitemapController extends Controller
{
    public function show()
    {
        $exists = Sitemap::exists();
        return response()->json([
            'exists' => $exists,
            'updated' => $exists ? date('c', filemtime(Sitemap::path())) : null,
            'count' => $exists ? substr_count(file_get_contents(Sitemap::path()), '<loc>') : 0,
            'url' => url('/sitemap.xml'),
            'base' => url('/'),
            'counts' => [
                'Static pages' => 8, 'Services' => Service::where('active', true)->count(), 'Legal pages' => Page::count(),
                'Projects' => Project::where('active', true)->count(), 'Products' => Product::where('active', true)->count(),
                'Blog posts' => Post::where('published', true)->count(),
            ],
        ]);
    }

    public function generate()
    {
        $n = Sitemap::generate();
        return response()->json(['message' => "sitemap.xml generated with {$n} URLs."]);
    }

    public function remove()
    {
        Sitemap::remove();
        return response()->json(['message' => 'Generated sitemap removed. A live sitemap is served instead.']);
    }
}
