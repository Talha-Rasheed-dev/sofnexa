<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $t) {
            $t->boolean('is_admin')->default(false)->after('password');
        });

        Schema::create('settings', function (Blueprint $t) {
            $t->string('key')->primary();
            $t->text('value')->nullable();
        });

        Schema::create('services', function (Blueprint $t) {
            $t->id();
            $t->string('title');
            $t->string('slug')->unique();
            $t->string('icon')->default('bi-code-slash');
            $t->string('short_desc', 400)->nullable();
            $t->text('description')->nullable();
            $t->text('deliverables')->nullable();
            $t->string('image')->nullable();
            $t->unsignedInteger('sort')->default(0);
            $t->boolean('active')->default(true);
            $t->timestamps();
        });

        Schema::create('projects', function (Blueprint $t) {
            $t->id();
            $t->string('title');
            $t->string('slug')->unique();
            $t->string('category')->nullable();
            $t->string('client')->nullable();
            $t->string('short_desc', 400)->nullable();
            $t->text('challenge')->nullable();
            $t->text('solution')->nullable();
            $t->text('features')->nullable();
            $t->text('results')->nullable();
            $t->string('tech')->nullable();
            $t->string('demo_url')->nullable();
            $t->string('image')->nullable();
            $t->text('gallery')->nullable();
            $t->boolean('featured')->default(false);
            $t->boolean('active')->default(true);
            $t->timestamps();
        });

        Schema::create('products', function (Blueprint $t) {
            $t->id();
            $t->string('title');
            $t->string('slug')->unique();
            $t->string('category')->nullable();
            $t->string('short_desc', 400)->nullable();
            $t->text('description')->nullable();
            $t->text('features')->nullable();
            $t->unsignedInteger('price')->default(0);
            $t->text('license_plans')->nullable(); // lines: Name|price|description
            $t->string('image')->nullable();
            $t->text('gallery')->nullable();
            $t->string('demo_url')->nullable();
            $t->boolean('demo_enabled')->default(true);
            $t->boolean('featured')->default(false);
            $t->boolean('active')->default(true);
            $t->timestamps();
        });

        Schema::create('plans', function (Blueprint $t) {
            $t->id();
            $t->string('name');
            $t->enum('billing', ['monthly', 'yearly'])->default('monthly');
            $t->unsignedInteger('price')->default(0);
            $t->text('features')->nullable();
            $t->text('usage_limits')->nullable();
            $t->boolean('popular')->default(false);
            $t->boolean('active')->default(true);
            $t->unsignedInteger('sort')->default(0);
            $t->timestamps();
        });

        Schema::create('customers', function (Blueprint $t) {
            $t->id();
            $t->string('name');
            $t->string('email')->unique();
            $t->string('phone')->nullable();
            $t->string('company')->nullable();
            $t->text('notes')->nullable(); // support history
            $t->timestamps();
        });

        Schema::create('orders', function (Blueprint $t) {
            $t->id();
            $t->string('order_no')->unique();
            $t->foreignId('customer_id')->nullable()->constrained()->nullOnDelete();
            $t->foreignId('product_id')->nullable()->constrained()->nullOnDelete();
            $t->string('customer_name');
            $t->string('customer_email');
            $t->string('customer_phone')->nullable();
            $t->string('item');
            $t->string('license_plan')->nullable();
            $t->unsignedInteger('amount')->default(0);
            $t->string('status')->default('pending');
            $t->string('payment_status')->default('unpaid');
            $t->string('payment_method')->nullable();
            $t->text('notes')->nullable();
            $t->timestamps();
        });

        Schema::create('leads', function (Blueprint $t) {
            $t->id();
            $t->string('type')->default('contact'); // contact, project, inquiry, demo
            $t->string('name');
            $t->string('email')->nullable();
            $t->string('phone')->nullable();
            $t->string('company')->nullable();
            $t->string('service')->nullable();
            $t->string('budget')->nullable();
            $t->date('deadline')->nullable();
            $t->text('message')->nullable();
            $t->string('attachment')->nullable();
            $t->string('status')->default('new');
            $t->date('followup_date')->nullable();
            $t->text('quotation')->nullable();
            $t->timestamps();
        });

        Schema::create('posts', function (Blueprint $t) {
            $t->id();
            $t->string('title');
            $t->string('slug')->unique();
            $t->string('category')->nullable();
            $t->string('tags')->nullable();
            $t->string('excerpt', 400)->nullable();
            $t->longText('content')->nullable();
            $t->string('image')->nullable();
            $t->string('meta_title')->nullable();
            $t->string('meta_description', 300)->nullable();
            $t->boolean('featured')->default(false);
            $t->boolean('published')->default(true);
            $t->timestamps();
        });

        Schema::create('licenses', function (Blueprint $t) {
            $t->id();
            $t->string('license_key')->unique();
            $t->foreignId('product_id')->nullable()->constrained()->nullOnDelete();
            $t->string('customer_email');
            $t->string('plan')->nullable();
            $t->string('status')->default('issued'); // issued, active, expired, suspended
            $t->date('expires_at')->nullable();
            $t->text('notes')->nullable();
            $t->timestamps();
        });

        Schema::create('pages', function (Blueprint $t) {
            $t->id();
            $t->string('slug')->unique();
            $t->string('title');
            $t->longText('content')->nullable();
            $t->timestamps();
        });
    }

    public function down(): void
    {
        foreach (['pages', 'licenses', 'posts', 'leads', 'orders', 'customers', 'plans', 'products', 'projects', 'services', 'settings'] as $table) {
            Schema::dropIfExists($table);
        }
        Schema::table('users', fn (Blueprint $t) => $t->dropColumn('is_admin'));
    }
};
