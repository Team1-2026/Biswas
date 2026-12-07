<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\Course;
use App\Models\Enquiry;
use App\Models\Faculty;
use App\Models\Stat;
use App\Models\Testimonial;
use App\Models\Setting;
use App\Models\CaBatch;
use App\Models\GalleryItem;
use App\Models\DemoClass;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;

class AdminApiController extends Controller
{
    // Auth Login
    public function login(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'password' => 'required',
        ]);

        $user = User::where('email', $request->email)->first();

        if (!$user || !Hash::check($request->password, $user->password)) {
            return response()->json([
                'success' => false,
                'message' => 'Invalid email or password.'
            ], 401);
        }

        // Return administrative payload token
        $token = base64_encode($user->id . ':' . $user->email . ':' . time());

        return response()->json([
            'success' => true,
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
            ],
            'token' => $token,
        ]);
    }

    // Dashboard Overview
    public function getDashboardMetrics()
    {
        return response()->json([
            'total_courses' => Course::count(),
            'total_enquiries' => Enquiry::count(),
            'pending_enquiries' => Enquiry::where('status', 'new')->count(),
            'total_faculty' => Faculty::count(),
            'total_ca_batches' => CaBatch::count(),
            'total_gallery_items' => GalleryItem::count(),
            'recent_enquiries' => Enquiry::latest()->take(5)->get(),
        ]);
    }

    // Enquiries Management
    public function getEnquiries(Request $request)
    {
        $query = Enquiry::query();
        if ($request->has('status') && $request->status !== 'all') {
            $query->where('status', $request->status);
        }
        return response()->json($query->latest()->get());
    }

    public function updateEnquiryStatus(Request $request, $id)
    {
        $enquiry = Enquiry::findOrFail($id);
        $enquiry->update([
            'status' => $request->input('status', $enquiry->status),
            'admin_notes' => $request->input('admin_notes', $enquiry->admin_notes),
        ]);

        return response()->json([
            'success' => true,
            'data' => $enquiry,
        ]);
    }

    public function deleteEnquiry($id)
    {
        $enquiry = Enquiry::findOrFail($id);
        $enquiry->delete();

        return response()->json([
            'success' => true,
            'message' => 'Enquiry deleted successfully.'
        ]);
    }

    // CA Batches CRUD
    public function getCaBatches()
    {
        return response()->json(CaBatch::orderBy('order')->latest()->get());
    }

    public function storeCaBatch(Request $request)
    {
        $data = $request->validate([
            'course_level' => 'required|string',
            'location' => 'nullable|string',
            'mode' => 'required|string',
            'start_date' => 'required|string',
            'timing' => 'required|string',
            'exam_attempt' => 'required|string',
            'fee' => 'nullable|string',
            'order' => 'nullable|integer',
            'is_active' => 'boolean',
        ]);

        if (empty($data['location'])) {
            $data['location'] = 'all';
        }
        if (empty($data['fee'])) {
            $data['fee'] = '-';
        }

        $batch = CaBatch::create($data);

        return response()->json(['success' => true, 'data' => $batch], 201);
    }

    public function updateCaBatch(Request $request, $id)
    {
        $batch = CaBatch::findOrFail($id);

        $data = $request->validate([
            'course_level' => 'sometimes|required|string',
            'location' => 'nullable|string',
            'mode' => 'sometimes|required|string',
            'start_date' => 'sometimes|required|string',
            'timing' => 'sometimes|required|string',
            'exam_attempt' => 'sometimes|required|string',
            'fee' => 'nullable|string',
            'order' => 'nullable|integer',
            'is_active' => 'boolean',
        ]);

        $batch->update($data);

        return response()->json(['success' => true, 'data' => $batch]);
    }

    public function deleteCaBatch($id)
    {
        $batch = CaBatch::findOrFail($id);
        $batch->delete();

        return response()->json(['success' => true, 'message' => 'CA Batch deleted successfully']);
    }

    // Courses CRUD
    public function getCourses()
    {
        return response()->json(Course::orderBy('order')->get());
    }

    public function storeCourse(Request $request)
    {
        $data = $request->validate([
            'title' => 'required|string',
            'slug' => 'required|string|unique:courses,slug',
            'subtitle' => 'nullable|string',
            'category' => 'nullable|string',
            'short_description' => 'required|string',
            'full_description' => 'nullable|string',
            'duration' => 'nullable|string',
            'badge' => 'nullable|string',
            'icon' => 'nullable|string',
            'video_url' => 'nullable|string',
            'is_active' => 'boolean',
        ]);

        $data['features'] = $request->input('features', []);
        $course = Course::create($data);

        return response()->json(['success' => true, 'data' => $course], 201);
    }

    public function updateCourse(Request $request, $id)
    {
        $course = Course::findOrFail($id);

        $data = $request->validate([
            'title' => 'sometimes|required|string',
            'slug' => 'sometimes|required|string|unique:courses,slug,' . $id,
            'subtitle' => 'nullable|string',
            'category' => 'nullable|string',
            'short_description' => 'sometimes|required|string',
            'full_description' => 'nullable|string',
            'duration' => 'nullable|string',
            'badge' => 'nullable|string',
            'icon' => 'nullable|string',
            'video_url' => 'nullable|string',
            'is_active' => 'boolean',
        ]);

        if ($request->has('features')) {
            $data['features'] = $request->input('features');
        }

        $course->update($data);

        return response()->json(['success' => true, 'data' => $course]);
    }

    public function deleteCourse($id)
    {
        $course = Course::findOrFail($id);
        $course->delete();

        return response()->json(['success' => true, 'message' => 'Course deleted successfully']);
    }

    // Faculty CRUD
    public function getFaculties()
    {
        $faculties = Faculty::orderBy('order')->orderByDesc('id')->get();
        $seederDesignations = [
            'practicing chartered accountant',
            'senior it & strategic management faculty',
            'practicing cost accountant',
            'senior corporate law faculty',
        ];

        $cleanName = function ($name) {
            $n = strtolower($name);
            $n = preg_replace('/\b(ca|cma|adv|advocate|dr|mr|mrs|ms)\.?\b/i', '', $n);
            $n = preg_replace('/\b(fca|aca|fcma|acma|acs|llb|mcom|mba|phd)\b/i', '', $n);
            return preg_replace('/[^a-z0-9]/', '', $n);
        };

        $unique = $faculties->groupBy(function ($f) use ($cleanName) {
            return $cleanName($f->name);
        })->map(function ($group) use ($seederDesignations) {
            if ($group->count() === 1) return $group->first();
            $custom = $group->first(function ($item) use ($seederDesignations) {
                return !in_array(strtolower(trim($item->designation)), $seederDesignations);
            });
            return $custom ?: $group->first();
        })->values()->sortBy('order')->values();

        return response()->json($unique);
    }

    public function storeFaculty(Request $request)
    {
        $cleanName = strtolower(preg_replace('/[^a-zA-Z0-9]/', '', $request->name ?? ''));
        if (!empty($cleanName)) {
            $existing = Faculty::all()->first(function ($item) use ($cleanName) {
                return strtolower(preg_replace('/[^a-zA-Z0-9]/', '', $item->name)) === $cleanName;
            });
            if ($existing) {
                return response()->json([
                    'success' => false,
                    'message' => "A faculty member named '{$existing->name}' already exists. Please edit that profile instead of adding a duplicate."
                ], 422);
            }
        }

        $data = $request->validate([
            'name' => 'required|string',
            'designation' => 'required|string',
            'qualification' => 'required|string',
            'bio' => 'nullable|string',
            'image' => 'nullable|file|image|mimes:jpeg,png,jpg,webp,gif|max:2048',
            'image_url' => 'nullable|string',
            'order' => 'nullable|integer',
        ], [
            'image.max' => 'The image size must be less than 2 MB.',
            'image.file' => 'The uploaded file must be a valid file.',
            'image.image' => 'The uploaded file must be an image.',
            'image.mimes' => 'The image must be a file of type: jpeg, png, jpg, webp, gif.',
        ]);

        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('faculties', 'public');
            $data['image_url'] = '/storage/' . $path;
        } elseif (!empty($data['image_url']) && str_starts_with($data['image_url'], 'data:image')) {
            if (preg_match('/^data:image\/(\w+);base64,\s*(.+)$/s', $data['image_url'], $matches)) {
                $ext = strtolower($matches[1]);
                if ($ext === 'jpeg') $ext = 'jpg';
                $imageDecoded = base64_decode($matches[2]);
                if ($imageDecoded !== false) {
                    if (strlen($imageDecoded) > 2 * 1024 * 1024) {
                        return response()->json([
                            'success' => false,
                            'message' => 'The image size must be less than 2 MB.'
                        ], 422);
                    }
                    $fileName = 'faculties/' . uniqid('fac_') . '.' . $ext;
                    Storage::disk('public')->put($fileName, $imageDecoded);
                    $data['image_url'] = '/storage/' . $fileName;
                }
            }
        }

        unset($data['image']);
        $faculty = Faculty::create($data);

        return response()->json(['success' => true, 'data' => $faculty], 201);
    }

    public function updateFaculty(Request $request, $id)
    {
        $faculty = Faculty::findOrFail($id);

        $data = $request->validate([
            'name' => 'sometimes|required|string',
            'designation' => 'sometimes|required|string',
            'qualification' => 'sometimes|required|string',
            'bio' => 'nullable|string',
            'image' => 'nullable|file|image|mimes:jpeg,png,jpg,webp,gif|max:2048',
            'image_url' => 'nullable|string',
            'order' => 'nullable|integer',
        ], [
            'image.max' => 'The image size must be less than 2 MB.',
            'image.file' => 'The uploaded file must be a valid file.',
            'image.image' => 'The uploaded file must be an image.',
            'image.mimes' => 'The image must be a file of type: jpeg, png, jpg, webp, gif.',
        ]);

        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('faculties', 'public');
            $data['image_url'] = '/storage/' . $path;
        } elseif (!empty($data['image_url']) && str_starts_with($data['image_url'], 'data:image')) {
            if (preg_match('/^data:image\/(\w+);base64,\s*(.+)$/s', $data['image_url'], $matches)) {
                $ext = strtolower($matches[1]);
                if ($ext === 'jpeg') $ext = 'jpg';
                $imageDecoded = base64_decode($matches[2]);
                if ($imageDecoded !== false) {
                    if (strlen($imageDecoded) > 2 * 1024 * 1024) {
                        return response()->json([
                            'success' => false,
                            'message' => 'The image size must be less than 2 MB.'
                        ], 422);
                    }
                    $fileName = 'faculties/' . uniqid('fac_') . '.' . $ext;
                    Storage::disk('public')->put($fileName, $imageDecoded);
                    $data['image_url'] = '/storage/' . $fileName;
                }
            }
        }

        unset($data['image']);
        $faculty->update($data);

        return response()->json(['success' => true, 'data' => $faculty]);
    }

    public function deleteFaculty($id)
    {
        $faculty = Faculty::findOrFail($id);
        $faculty->delete();

        return response()->json(['success' => true, 'message' => 'Faculty member deleted successfully']);
    }

    // Settings
    public function getSettings()
    {
        return response()->json(Setting::all());
    }

    public function updateSettings(Request $request)
    {
        $settings = $request->input('settings', []);

        foreach ($settings as $key => $val) {
            Setting::updateOrCreate(
                ['key' => $key],
                [
                    'value' => $val,
                    'label' => ucwords(str_replace('_', ' ', $key)),
                    'group' => 'general',
                ]
            );
        }

        if (!empty($settings['ca_youtube_url'])) {
            Course::where('slug', 'like', '%ca%')->where('slug', 'not like', '%cma%')->update(['video_url' => $settings['ca_youtube_url']]);
        }
        if (!empty($settings['cma_youtube_url'])) {
            Course::where('slug', 'like', '%cma%')->where('slug', 'not like', '%cat%')->update(['video_url' => $settings['cma_youtube_url']]);
        }

        return response()->json(['success' => true, 'message' => 'Settings updated successfully']);
    }

    // Gallery Management CRUD
    public function getGalleryItems(Request $request)
    {
        $query = GalleryItem::query();

        if ($request->has('category') && $request->category !== 'all' && $request->category !== '') {
            $query->where('category', $request->category);
        }

        if ($request->has('search') && $request->search !== '') {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                  ->orWhere('description', 'like', "%{$search}%")
                  ->orWhere('badge', 'like', "%{$search}%")
                  ->orWhere('category_label', 'like', "%{$search}%")
                  ->orWhere('year', 'like', "%{$search}%");
            });
        }

        return response()->json($query->orderBy('order', 'asc')->latest()->get());
    }

    public function storeGalleryItem(Request $request)
    {
        $data = $request->validate([
            'title' => 'required|string|max:255',
            'category' => 'required|string|max:100',
            'category_label' => 'nullable|string|max:100',
            'image' => 'nullable|file|image|mimes:jpeg,png,jpg,webp,gif|max:2048',
            'image_url' => 'nullable|string',
            'description' => 'nullable|string',
            'year' => 'nullable|string|max:50',
            'badge' => 'nullable|string|max:100',
            'order' => 'nullable|integer',
            'is_active' => 'nullable|boolean',
        ], [
            'image.max' => 'The image size must be less than 2 MB.',
            'image.file' => 'The uploaded file must be a valid file.',
            'image.image' => 'The uploaded file must be an image.',
            'image.mimes' => 'The image must be a file of type: jpeg, png, jpg, webp, gif.',
        ]);

        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('gallery', 'public');
            $data['image_url'] = '/storage/' . $path;
        } elseif (!empty($data['image_url']) && str_starts_with($data['image_url'], 'data:image')) {
            if (preg_match('/^data:image\/(\w+);base64,/', $data['image_url'], $type)) {
                $imageStr = substr($data['image_url'], strpos($data['image_url'], ',') + 1);
                $imageDecoded = base64_decode($imageStr);
                if ($imageDecoded !== false) {
                    if (strlen($imageDecoded) > 2 * 1024 * 1024) {
                        return response()->json([
                            'success' => false,
                            'message' => 'The image size must be less than 2 MB.'
                        ], 422);
                    }
                    $ext = strtolower($type[1]);
                    if ($ext === 'jpeg') $ext = 'jpg';
                    $fileName = 'gallery/' . uniqid('gal_') . '.' . $ext;
                    Storage::disk('public')->put($fileName, $imageDecoded);
                    $data['image_url'] = '/storage/' . $fileName;
                }
            }
        }

        if (empty($data['image_url'])) {
            return response()->json([
                'success' => false,
                'message' => 'Please provide an image file or an image URL.'
            ], 422);
        }

        if (!isset($data['order']) || $data['order'] === null) {
            $data['order'] = (GalleryItem::max('order') ?? 0) + 1;
        }

        if (!isset($data['is_active'])) {
            $data['is_active'] = true;
        }

        $item = GalleryItem::create($data);

        return response()->json([
            'success' => true,
            'message' => 'Gallery photo added successfully.',
            'data' => $item
        ], 201);
    }

    public function updateGalleryItem(Request $request, $id)
    {
        $item = GalleryItem::findOrFail($id);

        $data = $request->validate([
            'title' => 'sometimes|required|string|max:255',
            'category' => 'sometimes|required|string|max:100',
            'category_label' => 'nullable|string|max:100',
            'image' => 'nullable|file|image|mimes:jpeg,png,jpg,webp,gif|max:2048',
            'image_url' => 'nullable|string',
            'description' => 'nullable|string',
            'year' => 'nullable|string|max:50',
            'badge' => 'nullable|string|max:100',
            'order' => 'nullable|integer',
            'is_active' => 'nullable|boolean',
        ], [
            'image.max' => 'The image size must be less than 2 MB.',
            'image.file' => 'The uploaded file must be a valid file.',
            'image.image' => 'The uploaded file must be an image.',
            'image.mimes' => 'The image must be a file of type: jpeg, png, jpg, webp, gif.',
        ]);

        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('gallery', 'public');
            $data['image_url'] = '/storage/' . $path;
        } elseif (!empty($data['image_url']) && str_starts_with($data['image_url'], 'data:image')) {
            if (preg_match('/^data:image\/(\w+);base64,/', $data['image_url'], $type)) {
                $imageStr = substr($data['image_url'], strpos($data['image_url'], ',') + 1);
                $imageDecoded = base64_decode($imageStr);
                if ($imageDecoded !== false) {
                    if (strlen($imageDecoded) > 2 * 1024 * 1024) {
                        return response()->json([
                            'success' => false,
                            'message' => 'The image size must be less than 2 MB.'
                        ], 422);
                    }
                    $ext = strtolower($type[1]);
                    if ($ext === 'jpeg') $ext = 'jpg';
                    $fileName = 'gallery/' . uniqid('gal_') . '.' . $ext;
                    Storage::disk('public')->put($fileName, $imageDecoded);
                    $data['image_url'] = '/storage/' . $fileName;
                }
            }
        }

        $item->update($data);

        return response()->json([
            'success' => true,
            'message' => 'Gallery photo updated successfully.',
            'data' => $item
        ]);
    }

    public function deleteGalleryItem($id)
    {
        $item = GalleryItem::findOrFail($id);

        if ($item->image_url && str_starts_with($item->image_url, '/storage/gallery/')) {
            $filePath = str_replace('/storage/', '', $item->image_url);
            Storage::disk('public')->delete($filePath);
        }

        $item->delete();

        return response()->json([
            'success' => true,
            'message' => 'Gallery photo deleted successfully.'
        ]);
    }

    public function uploadGalleryImage(Request $request)
    {
        $request->validate([
            'image' => 'required|file|image|mimes:jpeg,png,jpg,webp,gif|max:2048',
        ], [
            'image.max' => 'The image size must be less than 2 MB.',
            'image.file' => 'The uploaded file must be a valid file.',
            'image.image' => 'The uploaded file must be an image.',
            'image.mimes' => 'The image must be a file of type: jpeg, png, jpg, webp, gif.',
        ]);

        $path = $request->file('image')->store('gallery', 'public');
        $url = '/storage/' . $path;

        return response()->json([
            'success' => true,
            'url' => $url,
            'path' => $path,
        ]);
    }

    // Demo Classes CRUD
    public function getDemoClasses(Request $request)
    {
        $query = DemoClass::query();

        if ($request->has('course') && $request->course && $request->course !== 'all') {
            $query->where('course', $request->course);
        }

        if ($request->has('search') && $request->search) {
            $s = $request->search;
            $query->where(function ($q) use ($s) {
                $q->where('title', 'like', "%{$s}%")
                  ->orWhere('subject', 'like', "%{$s}%")
                  ->orWhere('faculty_name', 'like', "%{$s}%");
            });
        }

        return response()->json($query->orderBy('order', 'asc')->latest()->get());
    }

    public function storeDemoClass(Request $request)
    {
        $data = $request->validate([
            'title' => 'required|string|max:255',
            'course' => 'required|string|max:100',
            'subject' => 'nullable|string|max:255',
            'faculty_name' => 'nullable|string|max:255',
            'video_url' => 'required|string|max:500',
            'duration' => 'nullable|string|max:50',
            'description' => 'nullable|string',
            'order' => 'nullable|integer',
            'is_active' => 'nullable|boolean',
        ]);

        $data['order'] = $data['order'] ?? 0;
        $data['is_active'] = $data['is_active'] ?? true;

        $demoClass = DemoClass::create($data);

        return response()->json([
            'success' => true,
            'message' => 'Demo class video added successfully.',
            'data' => $demoClass,
        ], 201);
    }

    public function updateDemoClass(Request $request, $id)
    {
        $demoClass = DemoClass::findOrFail($id);

        $data = $request->validate([
            'title' => 'sometimes|required|string|max:255',
            'course' => 'sometimes|required|string|max:100',
            'subject' => 'nullable|string|max:255',
            'faculty_name' => 'nullable|string|max:255',
            'video_url' => 'sometimes|required|string|max:500',
            'duration' => 'nullable|string|max:50',
            'description' => 'nullable|string',
            'order' => 'nullable|integer',
            'is_active' => 'nullable|boolean',
        ]);

        $demoClass->update($data);

        return response()->json([
            'success' => true,
            'message' => 'Demo class video updated successfully.',
            'data' => $demoClass,
        ]);
    }

    public function deleteDemoClass($id)
    {
        $demoClass = DemoClass::findOrFail($id);
        $demoClass->delete();

        return response()->json([
            'success' => true,
            'message' => 'Demo class video deleted successfully.',
        ]);
    }
}
