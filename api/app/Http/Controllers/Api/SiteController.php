<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\{Banner, Customer, Lead, Order, Page, Plan, Post, Product, Project, Service, Setting};
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class SiteController extends Controller
{
    private const PRIVATE_SETTINGS = ['notify_email', 'payment_info'];

    /** Public settings used by the whole site (navbar, footer, SEO defaults). */
    public function site()
    {
        $settings = collect(Setting::all_())->except(self::PRIVATE_SETTINGS);
        return response()->json([
            'settings' => $settings,
            'legal' => Page::orderBy('id')->get(['slug', 'title']),
        ]);
    }

    public function home()
    {
        return response()->json([
            'banners' => Banner::where('active', true)->whereNotNull('image')->orderBy('sort')->orderBy('id')->take(10)->get(['id', 'title', 'image', 'link']),
            'services' => Service::where('active', true)->orderBy('sort')->take(8)->get(),
            'products' => $this->withPlans(Product::where('active', true)->where('featured', true)->take(3)->get()),
            'projects' => Project::where('active', true)->orderByDesc('featured')->latest()->take(12)->get(),
            'posts' => $this->postList(Post::where('published', true)->latest()->take(3)->get()),
        ]);
    }

    public function services()
    {
        return response()->json([
            'services' => Service::where('active', true)->orderBy('sort')->get(),
            'plans' => Plan::where('active', true)->orderBy('sort')->get(),
        ]);
    }

    public function service(string $slug)
    {
        $service = Service::where('slug', $slug)->where('active', true)->firstOrFail();
        return response()->json([
            'service' => $service,
            'others' => Service::where('active', true)->where('id', '!=', $service->id)->orderBy('sort')->get(['id', 'title', 'slug']),
            'projects' => Project::where('active', true)->orderByDesc('featured')->latest()->take(3)->get(),
        ]);
    }

    public function projects(Request $r)
    {
        $q = Project::where('active', true);
        if ($r->category) $q->where('category', $r->category);
        return response()->json([
            'projects' => $q->latest()->get(),
            'categories' => Project::where('active', true)->whereNotNull('category')->distinct()->pluck('category'),
        ]);
    }

    public function project(string $slug)
    {
        $project = Project::where('slug', $slug)->where('active', true)->firstOrFail();
        return response()->json([
            'project' => $project,
            'related' => Project::where('active', true)->where('id', '!=', $project->id)->take(3)->get(),
        ]);
    }

    public function products(Request $r)
    {
        $q = Product::where('active', true);
        if ($r->q) $q->where(fn ($w) => $w->where('title', 'like', "%{$r->q}%")->orWhere('short_desc', 'like', "%{$r->q}%"));
        if ($r->category) $q->where('category', $r->category);
        match ($r->sort) {
            'price_asc' => $q->orderBy('price'),
            'price_desc' => $q->orderByDesc('price'),
            default => $q->latest(),
        };
        return response()->json([
            'products' => $this->withPlans($q->get()),
            'categories' => Product::where('active', true)->whereNotNull('category')->distinct()->pluck('category'),
        ]);
    }

    public function compare(Request $r)
    {
        $ids = array_slice(array_filter((array) $r->query('ids')), 0, 4);
        return response()->json(['products' => $this->withPlans(Product::where('active', true)->whereIn('id', $ids)->get())]);
    }

    public function product(string $slug)
    {
        $product = Product::where('slug', $slug)->where('active', true)->firstOrFail();
        return response()->json([
            'product' => $this->withPlans(collect([$product]))[0],
            'related' => $this->withPlans(Product::where('active', true)->where('id', '!=', $product->id)->take(3)->get()),
        ]);
    }

    public function purchase(Request $r, string $slug)
    {
        $product = Product::where('slug', $slug)->where('active', true)->firstOrFail();
        $d = $r->validate([
            'name' => 'required|string|max:120', 'email' => 'required|email', 'phone' => 'required|string|max:30',
            'license_plan' => 'nullable|string|max:120', 'payment_method' => 'required|string|max:60', 'notes' => 'nullable|string|max:1000',
        ]);
        $plan = collect($product->plansList())->firstWhere(0, $d['license_plan'] ?? null);
        $amount = $plan ? (int) preg_replace('/\D/', '', $plan[1]) : $product->price;

        $customer = Customer::firstOrCreate(['email' => $d['email']], ['name' => $d['name'], 'phone' => $d['phone']]);
        $order = Order::create([
            'order_no' => 'SN-' . strtoupper(Str::random(6)),
            'customer_id' => $customer->id, 'product_id' => $product->id,
            'customer_name' => $d['name'], 'customer_email' => $d['email'], 'customer_phone' => $d['phone'],
            'item' => $product->title, 'license_plan' => $d['license_plan'] ?? null, 'amount' => $amount,
            'payment_method' => $d['payment_method'], 'notes' => $d['notes'] ?? null,
        ]);
        return response()->json(['order_no' => $order->order_no], 201);
    }

    public function order(string $orderNo)
    {
        $o = Order::where('order_no', $orderNo)->firstOrFail();
        return response()->json([
            'order' => $o->only(['order_no', 'customer_name', 'item', 'license_plan', 'amount', 'payment_method', 'payment_status', 'status']),
            'payment_info' => Setting::all_()['payment_info'] ?? null,
        ]);
    }

    public function demoRequest(Request $r, string $slug)
    {
        $product = Product::where('slug', $slug)->where('active', true)->firstOrFail();
        $d = $r->validate(['name' => 'required|string|max:120', 'email' => 'required|email', 'phone' => 'nullable|string|max:30', 'message' => 'nullable|string|max:1000']);
        Lead::create($d + ['type' => 'demo', 'service' => $product->title]);
        return response()->json(['message' => 'Demo request received. We will contact you shortly.'], 201);
    }

    public function posts(Request $r)
    {
        $q = Post::where('published', true);
        if ($r->category) $q->where('category', $r->category);
        if ($r->tag) $q->where('tags', 'like', '%' . $r->tag . '%');
        if ($r->q) $q->where(fn ($w) => $w->where('title', 'like', "%{$r->q}%")->orWhere('excerpt', 'like', "%{$r->q}%"));
        $all = Post::where('published', true)->get(['category', 'tags']);
        $page = $q->latest()->paginate(9)->withQueryString();
        return response()->json([
            'posts' => $this->postList($page->getCollection()),
            'page' => $page->currentPage(), 'last_page' => $page->lastPage(), 'total' => $page->total(),
            'categories' => $all->pluck('category')->filter()->unique()->values(),
            'tags' => $all->flatMap(fn ($p) => array_map('trim', explode(',', (string) $p->tags)))->filter()->unique()->values(),
        ]);
    }

    public function post(string $slug)
    {
        $post = Post::where('slug', $slug)->where('published', true)->firstOrFail();
        return response()->json([
            'post' => $post,
            'related' => $this->postList(Post::where('published', true)->where('id', '!=', $post->id)->latest()->take(3)->get()),
        ]);
    }

    public function page(string $slug)
    {
        return response()->json(['page' => Page::where('slug', $slug)->firstOrFail()]);
    }

    public function contact(Request $r)
    {
        $d = $r->validate([
            'name' => 'required|string|max:120', 'email' => 'required|email', 'phone' => 'nullable|string|max:30',
            'service' => 'nullable|string|max:120', 'message' => 'required|string|max:3000', 'website' => 'max:0',
        ]);
        unset($d['website']);
        Lead::create($d + ['type' => $r->input('type') === 'inquiry' ? 'inquiry' : 'contact']);
        return response()->json(['message' => 'Message sent! We will get back to you soon.'], 201);
    }

    public function startProject(Request $r)
    {
        $d = $r->validate([
            'name' => 'required|string|max:120', 'email' => 'required|email', 'phone' => 'required|string|max:30', 'company' => 'nullable|string|max:120',
            'service' => 'required|string|max:120', 'budget' => 'required|string|max:60', 'deadline' => 'nullable|date|after:today',
            'message' => 'required|string|max:5000', 'attachment' => 'nullable|file|max:10240|mimes:pdf,doc,docx,zip,png,jpg,jpeg,txt',
        ]);
        unset($d['attachment']);
        if ($r->hasFile('attachment')) {
            $f = $r->file('attachment');
            $name = uniqid() . '-' . Str::slug(pathinfo($f->getClientOriginalName(), PATHINFO_FILENAME)) . '.' . ($f->extension() ?: 'bin');
            $f->move(public_path('uploads/leads'), $name);
            $d['attachment'] = 'uploads/leads/' . $name;
        }
        Lead::create($d + ['type' => 'project']);
        return response()->json(['message' => 'Thank you! Your project brief has been received. We will reply within 24 hours.'], 201);
    }

    private function withPlans($products)
    {
        return $products->map(fn ($p) => array_merge($p->toArray(), ['plans' => array_map(
            fn ($pl) => ['name' => $pl[0], 'price' => (int) preg_replace('/\D/', '', $pl[1]), 'description' => $pl[2]],
            $p->plansList()
        )]))->values();
    }

    /** Post cards: everything except the long content. */
    private function postList($posts)
    {
        return $posts->map(fn ($p) => collect($p->toArray())->except('content')->all())->values();
    }
}
