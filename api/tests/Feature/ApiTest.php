<?php

namespace Tests\Feature;

use App\Models\{Lead, License, Order, Post, Product, Project, Service, User};
use App\Support\Sitemap;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ApiTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed();
    }

    private function adminHeaders(): array
    {
        $token = $this->postJson('/api/admin/login', ['email' => 'admin@sofnexa.com', 'password' => 'Admin@12345'])->assertOk()->json('token');
        return ['Authorization' => 'Bearer ' . $token];
    }

    public function test_public_endpoints(): void
    {
        $this->getJson('/api/site')->assertOk()->assertJsonPath('settings.site_name', 'Sofnexa')->assertJsonMissingPath('settings.payment_info')->assertJsonMissingPath('settings.notify_email');
        $this->getJson('/api/home')->assertOk()->assertJsonStructure(['services', 'products', 'projects', 'posts']);
        $this->getJson('/api/services')->assertOk()->assertJsonStructure(['services', 'plans']);
        $this->getJson('/api/services/web-development')->assertOk()->assertJsonPath('service.slug', 'web-development');
        $this->getJson('/api/projects?category=Mobile%20App')->assertOk()->assertJsonCount(3, 'projects');
        $this->getJson('/api/projects/' . Project::first()->slug)->assertOk();
        $this->getJson('/api/products?q=school&sort=price_asc')->assertOk()->assertJsonPath('products.0.slug', 'school-management-system');
        $this->getJson('/api/products/school-management-system')->assertOk()->assertJsonPath('product.plans.1.name', 'Multi Site');
        $this->getJson('/api/products/compare?ids[]=1&ids[]=2')->assertOk()->assertJsonCount(2, 'products');
        $this->getJson('/api/posts?tag=erp')->assertOk()->assertJsonStructure(['posts', 'page', 'last_page', 'categories', 'tags']);
        $this->getJson('/api/posts/' . Post::first()->slug)->assertOk()->assertJsonStructure(['post' => ['content'], 'related']);
        $this->getJson('/api/pages/privacy-policy')->assertOk();
        $this->getJson('/api/services/nope')->assertNotFound();
        // list payloads do not carry the long article body
        $this->assertArrayNotHasKey('content', $this->getJson('/api/posts')->json('posts.0'));
    }

    public function test_forms_and_purchase(): void
    {
        $this->postJson('/api/contact', ['name' => 'A', 'email' => 'a@b.com', 'message' => 'hi'])->assertCreated();
        $this->postJson('/api/contact', ['name' => 'A'])->assertStatus(422)->assertJsonValidationErrors(['email', 'message']);
        $this->postJson('/api/contact', ['name' => 'Bot', 'email' => 'a@b.com', 'message' => 'x', 'website' => 'spam'])->assertStatus(422);
        $this->postJson('/api/start-project', ['name' => 'A', 'email' => 'a@b.com', 'phone' => '1', 'service' => 'Web', 'budget' => 'x', 'message' => 'hello'])->assertCreated();
        $this->assertSame(2, Lead::count());

        $p = Product::first();
        $res = $this->postJson("/api/products/{$p->slug}/purchase", ['name' => 'A', 'email' => 'a@b.com', 'phone' => '1', 'license_plan' => 'Multi Site', 'payment_method' => 'JazzCash'])->assertCreated();
        $order = Order::first();
        $this->assertSame($p->price * 2, $order->amount);
        $this->assertSame($order->order_no, $res->json('order_no'));
        $this->getJson('/api/orders/' . $order->order_no)->assertOk()->assertJsonStructure(['order', 'payment_info']);
        $this->postJson("/api/products/{$p->slug}/demo", ['name' => 'A', 'email' => 'a@b.com'])->assertCreated();
    }

    public function test_admin_requires_token(): void
    {
        $this->getJson('/api/admin/dashboard')->assertUnauthorized();
        $this->getJson('/api/admin/services', ['Authorization' => 'Bearer wrong'])->assertUnauthorized();
        $this->postJson('/api/admin/login', ['email' => 'admin@sofnexa.com', 'password' => 'bad'])->assertStatus(422);
        $this->postJson('/api/admin/login', ['email' => 'admin@sofnexa.com', 'password' => 'Admin@12345'])->assertOk()->assertJsonStructure(['token', 'user']);
    }

    public function test_admin_crud_and_extras(): void
    {
        $h = $this->adminHeaders();
        $this->getJson('/api/admin/me', $h)->assertOk()->assertJsonPath('user.email', 'admin@sofnexa.com');
        $this->getJson('/api/admin/dashboard', $h)->assertOk()->assertJsonCount(6, 'stats');
        $this->getJson('/api/admin/schema', $h)->assertOk()->assertJsonStructure(['resources' => ['services', 'orders'], 'options']);
        $this->getJson('/api/admin/settings', $h)->assertOk()->assertJsonStructure(['groups', 'values']);

        foreach (['services', 'projects', 'products', 'plans', 'orders', 'leads', 'posts', 'customers', 'licenses', 'pages'] as $res) {
            $this->getJson("/api/admin/{$res}", $h)->assertOk()->assertJsonStructure(['data', 'current_page', 'last_page']);
        }

        $id = $this->postJson('/api/admin/services', ['title' => 'New Svc', 'icon' => '', 'sort' => '', 'active' => '1'], $h)->assertCreated()->json('row.id');
        $this->assertSame('bi-code-slash', Service::find($id)->icon);
        $this->assertSame('new-svc', Service::find($id)->slug);
        $this->putJson("/api/admin/services/{$id}", ['title' => 'Renamed'], $h)->assertOk();
        $this->assertSame('Renamed', Service::find($id)->title);
        $this->postJson("/api/admin/services/{$id}", ['_method' => 'PUT', 'title' => 'Via POST'], $h)->assertOk();   // multipart style update
        $this->assertSame('Via POST', Service::find($id)->title);
        $this->deleteJson("/api/admin/services/{$id}", [], $h)->assertOk();
        $this->assertNull(Service::find($id));
        $this->postJson('/api/admin/services', [], $h)->assertStatus(422);

        $this->postJson('/api/admin/orders', ['customer_name' => 'X', 'customer_email' => 'x@y.com', 'item' => 'Thing', 'amount' => 100, 'status' => 'pending', 'payment_status' => 'unpaid'], $h)->assertCreated();
        $order = Order::first();
        $this->getJson("/api/admin/orders/{$order->id}/invoice", $h)->assertOk()->assertJsonStructure(['order', 'company']);

        $this->postJson('/api/admin/licenses', ['customer_email' => 'x@y.com', 'status' => 'issued', 'product_id' => ''], $h)->assertCreated();
        $lic = License::first();
        $this->assertNotEmpty($lic->license_key);
        $this->postJson("/api/admin/licenses/{$lic->id}/renew", [], $h)->assertOk();
        $this->assertSame('active', $lic->fresh()->status);

        $this->postJson('/api/admin/settings', ['site_name' => 'Renamed'], $h)->assertOk();
        $this->assertSame('Renamed', s('site_name'));
        $this->getJson('/api/admin/nope', $h)->assertNotFound();
    }

    public function test_password_change_and_logout(): void
    {
        $h = $this->adminHeaders();
        $this->postJson('/api/admin/password', ['current_password' => 'wrong', 'password' => 'NewStrongPass#1', 'password_confirmation' => 'NewStrongPass#1'], $h)->assertStatus(422);
        $this->postJson('/api/admin/password', ['current_password' => 'Admin@12345', 'password' => 'short', 'password_confirmation' => 'short'], $h)->assertStatus(422);
        $this->postJson('/api/admin/password', ['current_password' => 'Admin@12345', 'password' => 'NewStrongPass#1', 'password_confirmation' => 'NewStrongPass#1'], $h)->assertOk();
        $this->postJson('/api/admin/logout', [], $h)->assertOk();
        $this->getJson('/api/admin/me', $h)->assertUnauthorized();
        $this->assertNull(User::first()->api_token);
    }

    public function test_sitemap_generation(): void
    {
        Sitemap::remove();
        $r = $this->get('/sitemap.xml')->assertOk();
        $this->assertStringStartsWith('<?xml', $r->getContent());
        $this->assertNotFalse(simplexml_load_string($r->getContent()));
        $this->assertStringContainsString('/services/web-development', $r->getContent());

        $h = $this->adminHeaders();
        $this->postJson('/api/admin/sitemap', [], $h)->assertOk();
        $this->assertFileExists(public_path('sitemap.xml'));
        $this->getJson('/api/admin/sitemap', $h)->assertOk()->assertJsonPath('exists', true);
        $this->deleteJson('/api/admin/sitemap', [], $h)->assertOk();
        $this->assertFileDoesNotExist(public_path('sitemap.xml'));
    }

    public function test_server_injects_seo_into_the_spa(): void
    {
        if (! is_file(public_path('app.html'))) $this->markTestSkipped('Frontend is not built.');

        $html = $this->get('/services/web-development')->assertOk()->getContent();
        $this->assertStringContainsString('<title>Web Development in Sahiwal, Pakistan | Sofnexa</title>', $html);
        $this->assertStringContainsString('rel="canonical"', $html);
        $this->assertStringContainsString('"@type":"Service"', $html);
        $this->assertStringContainsString('twitter:image', $html);
        $this->assertStringNotContainsString('placeholder.svg', $html);

        $post = $this->get('/blog/' . Post::first()->slug)->assertOk()->getContent();
        $this->assertStringContainsString('"@type":"BlogPosting"', $post);
        $this->assertStringContainsString('og:type" content="article"', $post);

        $this->get('/products/school-management-system')->assertOk()->assertSee('"@type":"Product"', false);
        $this->get('/no-such-page')->assertNotFound()->assertSee('noindex', false);
        $this->get('/services/no-such-service')->assertNotFound();
        $this->get('/order/SN-ABC123')->assertOk()->assertSee('noindex,nofollow', false);
        $this->get('/robots.txt')->assertOk()->assertSee('Sitemap:', false);
        $this->assertSame(1, preg_match_all('/<title>/', $this->get('/')->getContent()));
    }
}
