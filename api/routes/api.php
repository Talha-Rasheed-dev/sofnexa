<?php

use App\Http\Controllers\Api\Admin\{AuthController, DashboardController, ResourceController, SettingsController, SitemapController};
use App\Http\Controllers\Api\SiteController;
use Illuminate\Support\Facades\Route;

// ---------- public ----------
Route::controller(SiteController::class)->group(function () {
    Route::get('site', 'site');
    Route::get('home', 'home');
    Route::get('services', 'services');
    Route::get('services/{slug}', 'service');
    Route::get('projects', 'projects');
    Route::get('projects/{slug}', 'project');
    Route::get('products', 'products');
    Route::get('products/compare', 'compare');
    Route::get('products/{slug}', 'product');
    Route::get('posts', 'posts');
    Route::get('posts/{slug}', 'post');
    Route::get('pages/{slug}', 'page');
    Route::get('orders/{orderNo}', 'order')->middleware('throttle:30,1');

    Route::middleware('throttle:10,1')->group(function () {
        Route::post('contact', 'contact');
        Route::post('start-project', 'startProject');
        Route::post('products/{slug}/purchase', 'purchase');
        Route::post('products/{slug}/demo', 'demoRequest');
    });
});

// ---------- admin ----------
Route::prefix('admin')->group(function () {
    Route::post('login', [AuthController::class, 'login'])->middleware('throttle:6,1');

    Route::middleware('admin')->group(function () {
        Route::post('logout', [AuthController::class, 'logout']);
        Route::get('me', [AuthController::class, 'me']);
        Route::post('password', [AuthController::class, 'password']);
        Route::get('schema', [ResourceController::class, 'schema']);
        Route::get('dashboard', DashboardController::class);
        Route::get('settings', [SettingsController::class, 'show']);
        Route::post('settings', [SettingsController::class, 'update']);
        Route::get('sitemap', [SitemapController::class, 'show']);
        Route::post('sitemap', [SitemapController::class, 'generate']);
        Route::delete('sitemap', [SitemapController::class, 'remove']);
        Route::get('orders/{id}/invoice', [ResourceController::class, 'invoice']);
        Route::post('licenses/{id}/{action}', [ResourceController::class, 'licenseAction']);

        Route::get('{res}', [ResourceController::class, 'index']);
        Route::post('{res}', [ResourceController::class, 'store']);
        Route::get('{res}/{id}', [ResourceController::class, 'show'])->whereNumber('id');
        Route::post('{res}/{id}', [ResourceController::class, 'update'])->whereNumber('id');
        Route::put('{res}/{id}', [ResourceController::class, 'update'])->whereNumber('id');
        Route::delete('{res}/{id}', [ResourceController::class, 'destroy'])->whereNumber('id');
    });
});
