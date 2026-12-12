<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('projects', fn (Blueprint $t) => $t->index(['active', 'featured']));
        Schema::table('products', fn (Blueprint $t) => $t->index(['active', 'featured']));
        Schema::table('posts', fn (Blueprint $t) => $t->index(['published', 'created_at']));
        Schema::table('services', fn (Blueprint $t) => $t->index(['active', 'sort']));
        Schema::table('leads', fn (Blueprint $t) => $t->index('status'));
        Schema::table('orders', fn (Blueprint $t) => $t->index(['status', 'payment_status']));
        Schema::table('orders', fn (Blueprint $t) => $t->index('customer_email'));
        Schema::table('licenses', fn (Blueprint $t) => $t->index('status'));
    }

    public function down(): void
    {
        Schema::table('projects', fn (Blueprint $t) => $t->dropIndex(['active', 'featured']));
        Schema::table('products', fn (Blueprint $t) => $t->dropIndex(['active', 'featured']));
        Schema::table('posts', fn (Blueprint $t) => $t->dropIndex(['published', 'created_at']));
        Schema::table('services', fn (Blueprint $t) => $t->dropIndex(['active', 'sort']));
        Schema::table('leads', fn (Blueprint $t) => $t->dropIndex(['status']));
        Schema::table('orders', fn (Blueprint $t) => $t->dropIndex(['status', 'payment_status']));
        Schema::table('orders', fn (Blueprint $t) => $t->dropIndex(['customer_email']));
        Schema::table('licenses', fn (Blueprint $t) => $t->dropIndex(['status']));
    }
};
