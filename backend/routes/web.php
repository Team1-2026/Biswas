<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('welcome');
});

// Serve public storage files directly with CORS headers (safe fallback for hosting environments)
Route::match(['get', 'head', 'options'], '/storage/{path}', function ($path) {
    if (request()->isMethod('options')) {
        return response('', 200, [
            'Access-Control-Allow-Origin' => '*',
            'Access-Control-Allow-Methods' => 'GET, HEAD, OPTIONS',
            'Access-Control-Allow-Headers' => '*',
        ]);
    }

    if (str_contains($path, '..')) {
        abort(403);
    }

    $fullPath = storage_path('app/public/' . $path);

    if (!file_exists($fullPath) || is_dir($fullPath)) {
        abort(404);
    }

    $mimeType = mime_content_type($fullPath) ?: 'image/jpeg';

    return response()->file($fullPath, [
        'Content-Type' => $mimeType,
        'Access-Control-Allow-Origin' => '*',
        'Access-Control-Allow-Methods' => 'GET, HEAD, OPTIONS',
        'Cache-Control' => 'public, max-age=31536000',
    ]);
})->where('path', '.*');

Route::get('/admin/{any?}', function () {
    return redirect('http://localhost:3000/admin');
})->where('any', '.*');
