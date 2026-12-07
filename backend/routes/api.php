<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\PublicApiController;
use App\Http\Controllers\AdminApiController;

// Public Endpoints
Route::get('/home', [PublicApiController::class, 'getHomeData']);
Route::get('/settings', [PublicApiController::class, 'getSettings']);
Route::get('/courses', [PublicApiController::class, 'getCourses']);
Route::get('/courses/{slug}', [PublicApiController::class, 'getCourseBySlug']);
Route::get('/ca-batches', [PublicApiController::class, 'getCaBatches']);
Route::get('/course-levels', [PublicApiController::class, 'getCourseLevels']);
Route::post('/enquiry', [PublicApiController::class, 'submitEnquiry']);
Route::get('/gallery', [PublicApiController::class, 'getGallery']);
Route::get('/faculties', [PublicApiController::class, 'getFaculties']);
Route::get('/demo-classes', [PublicApiController::class, 'getDemoClasses']);


// Admin Endpoints
Route::post('/admin/login', [AdminApiController::class, 'login']);
Route::get('/admin/dashboard', [AdminApiController::class, 'getDashboardMetrics']);
Route::get('/admin/enquiries', [AdminApiController::class, 'getEnquiries']);
Route::put('/admin/enquiries/{id}', [AdminApiController::class, 'updateEnquiryStatus']);
Route::delete('/admin/enquiries/{id}', [AdminApiController::class, 'deleteEnquiry']);

Route::get('/admin/ca-batches', [AdminApiController::class, 'getCaBatches']);
Route::post('/admin/ca-batches', [AdminApiController::class, 'storeCaBatch']);
Route::put('/admin/ca-batches/{id}', [AdminApiController::class, 'updateCaBatch']);
Route::delete('/admin/ca-batches/{id}', [AdminApiController::class, 'deleteCaBatch']);

Route::get('/admin/courses', [AdminApiController::class, 'getCourses']);
Route::post('/admin/courses', [AdminApiController::class, 'storeCourse']);
Route::put('/admin/courses/{id}', [AdminApiController::class, 'updateCourse']);
Route::delete('/admin/courses/{id}', [AdminApiController::class, 'deleteCourse']);

Route::get('/admin/faculties', [AdminApiController::class, 'getFaculties']);
Route::post('/admin/faculties', [AdminApiController::class, 'storeFaculty']);
Route::put('/admin/faculties/{id}', [AdminApiController::class, 'updateFaculty']);
Route::post('/admin/faculties/{id}', [AdminApiController::class, 'updateFaculty']);
Route::delete('/admin/faculties/{id}', [AdminApiController::class, 'deleteFaculty']);

Route::get('/admin/gallery', [AdminApiController::class, 'getGalleryItems']);
Route::match(['get', 'post'], '/admin/seed-gallery', function () {
    try {
        \Illuminate\Support\Facades\Artisan::call('db:seed', ['--class' => 'DatabaseSeeder']);
        return response()->json([
            'success' => true,
            'message' => 'Gallery seeder executed successfully.',
            'total' => \App\Models\GalleryItem::count(),
        ]);
    } catch (\Throwable $e) {
        return response()->json([
            'success' => false,
            'message' => $e->getMessage(),
        ], 500);
    }
});
Route::post('/admin/gallery', [AdminApiController::class, 'storeGalleryItem']);
Route::post('/admin/gallery/upload', [AdminApiController::class, 'uploadGalleryImage']);
Route::put('/admin/gallery/{id}', [AdminApiController::class, 'updateGalleryItem']);
Route::post('/admin/gallery/{id}', [AdminApiController::class, 'updateGalleryItem']);
Route::delete('/admin/gallery/{id}', [AdminApiController::class, 'deleteGalleryItem']);

Route::get('/admin/demo-classes', [AdminApiController::class, 'getDemoClasses']);
Route::post('/admin/demo-classes', [AdminApiController::class, 'storeDemoClass']);
Route::put('/admin/demo-classes/{id}', [AdminApiController::class, 'updateDemoClass']);
Route::post('/admin/demo-classes/{id}', [AdminApiController::class, 'updateDemoClass']);
Route::delete('/admin/demo-classes/{id}', [AdminApiController::class, 'deleteDemoClass']);

Route::get('/admin/settings', [AdminApiController::class, 'getSettings']);
Route::post('/admin/settings', [AdminApiController::class, 'updateSettings']);

// Diagnostic & Auto-fix for server storage symlink (Run in browser: /api/admin/fix-storage-link)
Route::get('/admin/fix-storage-link', function () {
    $results = [];
    $target = storage_path('app/public');
    $link = public_path('storage');

    $results['storage_target'] = $target;
    $results['public_link'] = $link;
    $results['target_exists'] = file_exists($target);
    $results['link_exists_before'] = file_exists($link);
    $results['is_link_before'] = is_link($link);

    // If an empty real directory exists instead of a symlink, report warning
    if (file_exists($link) && !is_link($link) && is_dir($link)) {
        $files = array_diff(scandir($link), ['.', '..']);
        if (empty($files)) {
            @rmdir($link);
            $results['action_taken'] = "Deleted empty directory 'public/storage' so symlink could be created.";
        } else {
            $results['warning'] = "A real directory 'public/storage' exists with files. It is not a symlink to 'storage/app/public'.";
        }
    }

    // Attempt Artisan storage:link
    try {
        \Illuminate\Support\Facades\Artisan::call('storage:link');
        $results['artisan_output'] = trim(\Illuminate\Support\Facades\Artisan::output()) ?: 'Artisan storage:link executed.';
    } catch (\Throwable $e) {
        $results['artisan_error'] = $e->getMessage();
    }

    // Check again
    $results['link_exists_now'] = file_exists($link);
    $results['is_link_now'] = is_link($link);

    // If still not a symlink, try native PHP symlink
    if (!is_link($link) && !file_exists($link)) {
        $success = @symlink($target, $link);
        $results['native_symlink_attempt'] = $success ? 'Created successfully' : 'Failed to create native symlink';
        $results['is_link_now'] = is_link($link);
    }

    $results['success'] = is_link($link) || file_exists($link);
    $results['message'] = $results['success']
        ? 'Storage symlink is active! Uploaded images in storage/app/public are now accessible via /storage/.'
        : 'Could not create symlink automatically. Please run "php artisan storage:link" in cPanel terminal or cron jobs.';

    return response()->json($results, 200, ['Content-Type' => 'application/json']);
});

// Serve public storage files directly via API prefix with CORS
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
