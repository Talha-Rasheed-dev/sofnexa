<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\{Customer, License, Order, Product};
use App\Support\Admin;
use App\Support\Sitemap;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class ResourceController extends Controller
{
    private function cfg(string $res): array
    {
        return Admin::resources()[$res] ?? abort(404);
    }

    /** Resource definitions so the React admin can render lists and forms generically. */
    public function schema()
    {
        $resources = collect(Admin::resources())->map(fn ($c) => collect($c)->except('model')->all())->all();
        return response()->json([
            'resources' => $resources,
            'options' => ['products' => Product::orderBy('title')->pluck('title', 'id')],
        ]);
    }

    public function index(Request $r, string $res)
    {
        $c = $this->cfg($res);
        $q = $c['model']::query();
        if ($term = $r->q) {
            $q->where(function ($w) use ($c, $term) {
                foreach ($c['search'] ?? array_slice(array_keys($c['columns']), 0, 2) as $col) $w->orWhere($col, 'like', "%$term%");
            });
        }
        if ($r->status && isset($c['fields']['status'])) $q->where('status', $r->status);
        [$col, $dir] = $c['order'] ?? ['id', 'desc'];
        return response()->json($q->orderBy($col, $dir)->paginate(15)->withQueryString());
    }

    public function show(string $res, int $id)
    {
        $c = $this->cfg($res);
        $row = $c['model']::findOrFail($id);
        $out = ['row' => $row];
        if ($c['show_orders'] ?? false) $out['orders'] = Order::where('customer_email', $row->email)->latest()->get(['id', 'order_no', 'amount', 'status']);
        return response()->json($out);
    }

    public function store(Request $r, string $res)
    {
        $c = $this->cfg($res);
        abort_if($c['no_create'] ?? false, 404);
        $row = $this->fill($r, $c, new $c['model']());
        return response()->json(['row' => $row, 'message' => $c['singular'] . ' created.'], 201);
    }

    public function update(Request $r, string $res, int $id)
    {
        $c = $this->cfg($res);
        $row = $this->fill($r, $c, $c['model']::findOrFail($id));
        return response()->json(['row' => $row, 'message' => $c['singular'] . ' updated.']);
    }

    public function destroy(string $res, int $id)
    {
        $c = $this->cfg($res);
        abort_if($c['no_create'] ?? false, 404);
        $c['model']::findOrFail($id)->delete();
        return response()->json(['message' => 'Deleted.']);
    }

    public function licenseAction(int $id, string $action)
    {
        $l = License::findOrFail($id);
        match ($action) {
            'activate' => $l->update(['status' => 'active']),
            'suspend' => $l->update(['status' => 'suspended']),
            'expire' => $l->update(['status' => 'expired', 'expires_at' => now()]),
            'renew' => $l->update(['status' => 'active', 'expires_at' => ($l->expires_at && $l->expires_at->isFuture() ? $l->expires_at : now())->addYear()]),
            default => abort(404),
        };
        return response()->json(['row' => $l->fresh(), 'message' => "License updated: {$action}."]);
    }

    public function invoice(int $id)
    {
        return response()->json([
            'order' => Order::findOrFail($id),
            'company' => collect(['site_name', 'address', 'phone', 'email'])->mapWithKeys(fn ($k) => [$k => s($k)]),
        ]);
    }

    private function fill(Request $r, array $c, $row)
    {
        $rules = [];
        foreach ($c['fields'] as $k => $f) {
            $rules[$k] = match ($f[1]) {
                'image' => 'nullable|image|max:4096',
                'number' => 'nullable|numeric',
                'date' => 'nullable|date',
                'email' => (in_array($k, ['email', 'customer_email']) ? 'required' : 'nullable') . '|email',
                'checkbox' => 'nullable',
                default => in_array($k, ['title', 'name', 'item', 'customer_name']) ? 'required|string' : 'nullable|string',
            };
        }
        $data = $r->validate($rules);

        foreach ($c['fields'] as $k => $f) {
            if ($f[1] === 'checkbox') $data[$k] = filter_var($r->input($k), FILTER_VALIDATE_BOOLEAN);
            if ($f[1] === 'image') {
                unset($data[$k]);
                if ($r->hasFile($k)) $data[$k] = store_image($r->file($k));
            }
            if ($f[1] === 'number' && ($data[$k] ?? '') === '') $data[$k] = 0;
        }

        if (array_key_exists('icon', $c['fields']) && empty($data['icon'])) $data['icon'] = 'bi-code-slash';

        if (isset($c['slug']) && ! $row->exists) {
            $base = Str::slug($data[$c['slug']]) ?: 'item';
            $slug = $base;
            $i = 2;
            while ($c['model']::where('slug', $slug)->exists()) $slug = $base . '-' . $i++;
            $data['slug'] = $slug;
        }
        if (isset($c['fields']['order_no']) && empty($data['order_no'])) $data['order_no'] = 'SN-' . strtoupper(Str::random(6));
        if (isset($c['fields']['license_key']) && empty($data['license_key'])) {
            $data['license_key'] = strtoupper(implode('-', [Str::random(4), Str::random(4), Str::random(4), Str::random(4)]));
        }
        if (isset($c['fields']['order_no']) && ! $row->exists) {
            $cust = Customer::firstOrCreate(['email' => $data['customer_email']], ['name' => $data['customer_name']]);
            $data['customer_id'] = $cust->id;
        }

        $row->fill($data)->save();

        // keep a previously generated sitemap.xml in sync with content changes
        if (in_array($c['singular'], ['Project', 'Product', 'Article', 'Page', 'Service']) && Sitemap::exists()) {
            Sitemap::generate();
        }
        return $row->fresh();
    }
}
