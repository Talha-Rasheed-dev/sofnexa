<?php

namespace App\Http\Controllers;

use App\Models\{Page, Post, Product, Project, Service};
use App\Support\Sitemap;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

/**
 * Serves the built React app (public/app.html) and injects SEO data into it on the server:
 * title, description, canonical, Open Graph / Twitter tags, JSON-LD, a real 404 status for unknown
 * pages and a <noscript> fallback with links and text for crawlers that do not run JavaScript.
 */
class SpaController extends Controller
{
    public function show(Request $r, ?string $path = '')
    {
        $tpl = public_path('app.html');
        if (! is_file($tpl)) {
            return response('Frontend is not built yet. Run "npm run build" inside the frontend folder.', 503);
        }

        $path = '/' . trim((string) $path, '/');
        $m = $this->resolve($path);
        $html = file_get_contents($tpl);
        $html = str_replace('<!--SEO_HEAD-->', $this->head($m, $path), $html);
        $html = str_replace('<!--SEO_BODY-->', '<noscript>' . $this->noscript($m) . '</noscript>', $html);

        return response($html, $m['status'] ?? 200)->header('Content-Type', 'text/html; charset=UTF-8');
    }

    public function sitemap()
    {
        return response(Sitemap::xml(), 200, ['Content-Type' => 'application/xml; charset=UTF-8']);
    }

    public function robots()
    {
        $body = "User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /order/\nDisallow: /products/compare\nDisallow: /api/\n\nSitemap: " . url('/sitemap.xml') . "\n";
        return response($body, 200, ['Content-Type' => 'text/plain; charset=UTF-8']);
    }

    // ------------------------------------------------------------------

    private function site(): string
    {
        return s('site_name', 'Sofnexa');
    }

    private function title(string $t): string
    {
        return stripos($t, $this->site()) !== false ? $t : $t . ' | ' . $this->site();
    }

    private function resolve(string $path): array
    {
        $site = $this->site();
        $default = s('meta_description', '');

        $static = [
            '/' => [s('meta_title', $site), $default, 'Home'],
            '/about' => ["About {$site} | Software House in Sahiwal", "Meet {$site}, a software house at Jogi Chowk, Sahiwal. Learn about our experience, skills and the process we use to deliver websites, apps and ERP systems.", 'About us'],
            '/services' => ['Web & App Development Services in Sahiwal', 'Custom website, mobile app, ERP, UI/UX and SEO services from ' . $site . ', a software house in Sahiwal, Pakistan. Free consultation and quotation.', 'Our Services'],
            '/portfolio' => ['Portfolio: Websites & Mobile Apps We Built', "Browse websites, e-commerce stores, POS systems and mobile apps delivered by {$site} for clients in Pakistan, the UAE and abroad.", 'Portfolio'],
            '/products' => ['Ready-Made Software for Business in Pakistan', "School management, POS, clinic and admin panel software with flexible license plans, free demos and installation support from {$site}.", 'Software Products'],
            '/blog' => ['Web, App & ERP Development Blog', "Practical guides on websites, mobile apps, ERP and business software for owners in Pakistan, written by the {$site} team in Sahiwal.", 'Blog'],
            '/contact' => ['Contact Our Software House in Sahiwal', "Contact {$site} at Jogi Chowk, Sahiwal by phone, WhatsApp or email, or send a message. We reply to project enquiries within 24 hours.", 'Contact Us'],
            '/start-project' => ['Start Your Software Project | Free Quotation', 'Share your requirements, budget and deadline and get a free quotation for your website, mobile app or business software within 24 hours.', 'Start a Project'],
        ];
        if (isset($static[$path])) {
            [$t, $d, $h1] = $static[$path];
            return ['title' => $this->title($t), 'desc' => $d, 'h1' => $h1, 'crumb' => $path === '/' ? null : $h1, 'ld' => []];
        }

        if (preg_match('#^/services/([^/]+)$#', $path, $x)) {
            $s = Service::where('slug', $x[1])->where('active', true)->first();
            if ($s) {
                $name = $s->title;
                return [
                    'title' => $this->title($name . ' in Sahiwal, Pakistan'),
                    'desc' => Str::limit(trim(($s->short_desc ? $s->short_desc . ' ' : '') . 'Professional ' . strtolower($name) . ' by ' . $this->site() . ' in Sahiwal. Free consultation and quotation.'), 158, ''),
                    'h1' => $name . ' in Sahiwal, Pakistan', 'crumb' => 'Services / ' . $name, 'body' => nl2br(e($s->description)),
                    'ld' => [['~type' => 'Service', 'name' => $name . ' in Sahiwal, Pakistan', 'serviceType' => $name, 'description' => $s->short_desc, 'url' => url($path), 'provider' => ['~id' => url('/') . '#org'], 'areaServed' => ['Sahiwal', 'Pakistan', 'Worldwide']]],
                ];
            }
        } elseif (preg_match('#^/portfolio/([^/]+)$#', $path, $x)) {
            $p = Project::where('slug', $x[1])->where('active', true)->first();
            if ($p) {
                return [
                    'title' => $this->title($p->title), 'desc' => Str::limit(trim($p->short_desc . ' ' . $p->solution), 158, ''),
                    'h1' => $p->title, 'crumb' => 'Portfolio / ' . $p->title, 'body' => e($p->short_desc . ' ' . $p->solution),
                    'ld' => [['~type' => 'CreativeWork', 'name' => $p->title, 'description' => $p->short_desc, 'image' => $this->abs($p->image), 'genre' => $p->category, 'url' => url($path), 'creator' => ['~id' => url('/') . '#org']]],
                ];
            }
        } elseif ($path === '/products/compare') {
            return ['title' => $this->title('Compare Products'), 'desc' => $default, 'h1' => 'Compare Products', 'robots' => 'noindex,follow', 'ld' => []];
        } elseif (preg_match('#^/products/([^/]+)$#', $path, $x)) {
            $p = Product::where('slug', $x[1])->where('active', true)->first();
            if ($p) {
                return [
                    'title' => $this->title($p->title), 'desc' => $p->short_desc, 'h1' => $p->title, 'crumb' => 'Products / ' . $p->title,
                    'body' => e($p->description) . '<ul>' . collect(preg_split('/\r?\n/', (string) $p->features))->filter()->map(fn ($f) => '<li>' . e($f) . '</li>')->implode('') . '</ul>',
                    'ld' => [['~type' => 'Product', 'name' => $p->title, 'description' => $p->short_desc, 'image' => $this->abs($p->image), 'category' => $p->category, 'brand' => ['~type' => 'Brand', 'name' => $this->site()], 'offers' => ['~type' => 'Offer', 'priceCurrency' => 'PKR', 'price' => $p->price, 'availability' => 'https://schema.org/InStock', 'url' => url($path)]]],
                ];
            }
        } elseif (preg_match('#^/blog/([^/]+)$#', $path, $x)) {
            $p = Post::where('slug', $x[1])->where('published', true)->first();
            if ($p) {
                return [
                    'title' => $this->title($p->meta_title ?: $p->title), 'desc' => $p->meta_description ?: $p->excerpt, 'h1' => $p->title,
                    'crumb' => 'Blog / ' . Str::limit($p->title, 40), 'og_type' => 'article', 'image' => $p->image, 'body' => $p->content,
                    'ld' => [['~type' => 'BlogPosting', 'headline' => $p->title, 'datePublished' => $p->created_at->toIso8601String(), 'dateModified' => $p->updated_at->toIso8601String(), 'description' => $p->meta_description ?: $p->excerpt, 'author' => ['~type' => 'Organization', 'name' => $this->site()], 'image' => $this->abs($p->image)]],
                ];
            }
        } elseif (preg_match('#^/legal/([^/]+)$#', $path, $x)) {
            $p = Page::where('slug', $x[1])->first();
            if ($p) {
                return ['title' => $this->title($p->title), 'desc' => $default, 'h1' => $p->title, 'crumb' => $p->title, 'body' => $p->content, 'ld' => []];
            }
        } elseif (preg_match('#^/order/#', $path)) {
            return ['title' => $this->title('Order received'), 'desc' => $default, 'h1' => 'Order received', 'robots' => 'noindex,nofollow', 'ld' => []];
        } elseif (str_starts_with($path, '/admin')) {
            return ['title' => $this->title('Admin'), 'desc' => '', 'h1' => 'Admin', 'robots' => 'noindex,nofollow', 'ld' => []];
        }

        return ['status' => 404, 'title' => $this->title('Page not found'), 'desc' => $default, 'h1' => 'Page not found', 'robots' => 'noindex,follow', 'ld' => []];
    }

    private function abs(?string $img): string
    {
        if (! $img) return $this->ogDefault();
        return str_starts_with($img, 'http') ? $img : url($img);
    }

    private function ogDefault(): string
    {
        $og = s('og_image');
        return ($og && ! str_ends_with(strtolower($og), '.svg')) ? $this->abs($og) : url('/og-default.jpg');
    }

    private function head(array $m, string $path): string
    {
        $site = $this->site();
        $e = fn ($v) => e((string) $v);
        $robots = $m['robots'] ?? 'index,follow,max-image-preview:large,max-snippet:-1';
        $image = ! empty($m['image']) ? $this->abs($m['image']) : $this->ogDefault();
        $canon = url($path === '/' ? '/' : $path);
        $logo = (s('logo') && ! str_ends_with(strtolower(s('logo')), '.svg')) ? $this->abs(s('logo')) : url('/logo.png');
        $phone = intl_phone(s('phone', ''));

        $h = '<title>' . $e($m['title']) . "</title>\n";
        $h .= '<meta name="description" content="' . $e($m['desc']) . "\">\n";
        $h .= '<meta name="robots" content="' . $e($robots) . "\">\n";
        $h .= '<link rel="canonical" href="' . $e($canon) . "\">\n";
        foreach ([
            ['property', 'og:site_name', $site], ['property', 'og:locale', 'en_PK'], ['property', 'og:type', $m['og_type'] ?? 'website'],
            ['property', 'og:url', $canon], ['property', 'og:title', $m['title']], ['property', 'og:description', $m['desc']],
            ['property', 'og:image', $image], ['name', 'twitter:card', 'summary_large_image'], ['name', 'twitter:title', $m['title']],
            ['name', 'twitter:description', $m['desc']], ['name', 'twitter:image', $image],
        ] as [$attr, $k, $v]) {
            $h .= '<meta ' . $attr . '="' . $k . '" content="' . $e($v) . "\">\n";
        }
        if (s('google_verification')) $h .= '<meta name="google-site-verification" content="' . $e(s('google_verification')) . "\">\n";
        if (s('bing_verification')) $h .= '<meta name="msvalidate.01" content="' . $e(s('bing_verification')) . "\">\n";

        $org = array_filter([
            '~type' => ['Organization', 'ProfessionalService', 'LocalBusiness'], '~id' => url('/') . '#org', 'name' => $site, 'url' => url('/'),
            'logo' => $logo, 'image' => $this->ogDefault(), 'description' => s('meta_description'), 'telephone' => $phone, 'email' => s('email'),
            'address' => ['~type' => 'PostalAddress', 'streetAddress' => 'Jogi Chowk', 'addressLocality' => 'Sahiwal', 'addressRegion' => 'Punjab', 'addressCountry' => 'PK'],
            'geo' => s('geo_lat') && s('geo_lng') ? ['~type' => 'GeoCoordinates', 'latitude' => (float) s('geo_lat'), 'longitude' => (float) s('geo_lng')] : null,
            'openingHoursSpecification' => [['~type' => 'OpeningHoursSpecification', 'dayOfWeek' => ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], 'opens' => '10:00', 'closes' => '20:00']],
            'areaServed' => ['Sahiwal', 'Pakistan', 'Worldwide'],
            'sameAs' => array_values(array_filter([s('facebook'), s('linkedin'), s('github'), s('instagram'), s('google_business')])) ?: null,
            'contactPoint' => [['~type' => 'ContactPoint', 'telephone' => $phone, 'contactType' => 'customer support', 'availableLanguage' => ['English', 'Urdu']]],
        ]);
        $h .= ld_json(['~graph' => [$org, ['~type' => 'WebSite', '~id' => url('/') . '#website', 'url' => url('/'), 'name' => $site, 'publisher' => ['~id' => url('/') . '#org'], 'inLanguage' => 'en']]]) . "\n";

        if (! empty($m['crumb'])) {
            $h .= ld_json(['~type' => 'BreadcrumbList', 'itemListElement' => [
                ['~type' => 'ListItem', 'position' => 1, 'name' => 'Home', 'item' => url('/')],
                ['~type' => 'ListItem', 'position' => 2, 'name' => $m['crumb'], 'item' => $canon],
            ]]) . "\n";
        }
        foreach ($m['ld'] as $block) $h .= ld_json($block) . "\n";

        return $h;
    }

    private function noscript(array $m): string
    {
        $nav = '';
        foreach (['/' => 'Home', '/about' => 'About', '/services' => 'Services', '/portfolio' => 'Portfolio', '/products' => 'Products', '/blog' => 'Blog', '/contact' => 'Contact', '/start-project' => 'Start a project'] as $href => $label) {
            $nav .= '<a href="' . e(url($href)) . '">' . e($label) . '</a> ';
        }
        return '<h1>' . e($m['h1'] ?? $m['title']) . '</h1><p>' . e($m['desc'] ?? '') . '</p>'
            . ($m['body'] ?? '') . '<nav>' . $nav . '</nav><p>This website needs JavaScript to work fully.</p>';
    }
}
