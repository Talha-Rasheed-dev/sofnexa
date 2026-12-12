<?php

use App\Http\Controllers\SpaController;
use Illuminate\Support\Facades\Route;

Route::get('/sitemap.xml', [SpaController::class, 'sitemap']);
Route::get('/robots.txt', [SpaController::class, 'robots']);

// Everything else is the React app; the server injects SEO meta tags and a proper 404 status.
Route::get('/{path?}', [SpaController::class, 'show'])->where('path', '^(?!api/).*$');
