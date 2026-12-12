<?php

namespace App\Support;

use App\Models\{Page, Post, Product, Project, Service};

class Sitemap
{
    public static function path(): string
    {
        return public_path('sitemap.xml');
    }

    public static function exists(): bool
    {
        return is_file(self::path());
    }

    /** @return array<int, array{0:string,1:?\Illuminate\Support\Carbon,2:float,3:string}> loc, lastmod, priority, changefreq */
    public static function urls(): array
    {
        $urls = [];
        foreach ([['/', 1.0, 'weekly'], ['/about', .7, 'monthly'], ['/services', .9, 'monthly'], ['/portfolio', .8, 'weekly'],
            ['/products', .9, 'weekly'], ['/blog', .8, 'daily'], ['/start-project', .8, 'monthly'], ['/contact', .7, 'monthly']] as [$p, $pr, $cf]) {
            $urls[] = [url($p), null, $pr, $cf];
        }
        foreach (Service::where('active', true)->get() as $m) $urls[] = [url('/services/' . $m->slug), $m->updated_at, .8, 'monthly'];
        foreach (Page::all() as $m) $urls[] = [url('/legal/' . $m->slug), $m->updated_at, .3, 'yearly'];
        foreach (Project::where('active', true)->get() as $m) $urls[] = [url('/portfolio/' . $m->slug), $m->updated_at, .7, 'monthly'];
        foreach (Product::where('active', true)->get() as $m) $urls[] = [url('/products/' . $m->slug), $m->updated_at, .8, 'weekly'];
        foreach (Post::where('published', true)->get() as $m) $urls[] = [url('/blog/' . $m->slug), $m->updated_at, .6, 'monthly'];
        return $urls;
    }

    public static function xml(): string
    {
        return self::exists() ? file_get_contents(self::path()) : self::build();
    }

    /** Plain PHP so servers with short_open_tag enabled cannot choke on the XML declaration. */
    public static function build(): string
    {
        $nl = "\n";
        $x = '<' . '?xml version="1.0" encoding="UTF-8"?>' . $nl . '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' . $nl;
        foreach (self::urls() as [$loc, $mod, $pr, $cf]) {
            $x .= '  <url>' . $nl . '    <loc>' . htmlspecialchars($loc, ENT_XML1 | ENT_QUOTES, 'UTF-8') . '</loc>' . $nl;
            if ($mod) $x .= '    <lastmod>' . $mod->toAtomString() . '</lastmod>' . $nl;
            $x .= '    <changefreq>' . $cf . '</changefreq>' . $nl . '    <priority>' . number_format($pr, 1) . '</priority>' . $nl . '  </url>' . $nl;
        }
        return $x . '</urlset>' . $nl;
    }

    /** Writes public/sitemap.xml and returns the number of URLs. */
    public static function generate(): int
    {
        file_put_contents(self::path(), self::build(), LOCK_EX);
        return count(self::urls());
    }

    public static function remove(): void
    {
        if (self::exists()) unlink(self::path());
    }
}
