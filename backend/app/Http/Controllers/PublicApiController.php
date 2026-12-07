<?php

namespace App\Http\Controllers;

use App\Models\Course;
use App\Models\CourseLevel;
use App\Models\Stat;
use App\Models\Faculty;
use App\Models\Testimonial;
use App\Models\Setting;
use App\Models\Enquiry;
use App\Models\CaBatch;
use App\Models\GalleryItem;
use App\Models\DemoClass;
use App\Mail\AdminEnquiryAlertMail;
use App\Mail\UserThankYouMail;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Log;

class PublicApiController extends Controller
{
    public function getHomeData()
    {
        return response()->json([
            'courses' => Course::with('levels')->where('is_active', true)->orderBy('order')->get(),
            'stats' => Stat::orderBy('order')->get(),
            'faculties' => Faculty::orderBy('order')->orderBy('id')->get()->unique(function ($f) {
                return strtolower(preg_replace('/[^a-zA-Z0-9]/', '', $f->name));
            })->values(),
            'testimonials' => Testimonial::orderBy('order')->get(),
            'settings' => Setting::all()->pluck('value', 'key'),
        ]);
    }

    public function getSettings()
    {
        return response()->json(Setting::all()->pluck('value', 'key'));
    }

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

    public function getCaBatches(Request $request)
    {
        $query = CaBatch::where('is_active', true);

        if ($request->has('course_level') && $request->course_level) {
            $query->where('course_level', $request->course_level);
        }

        if ($request->has('course_type') && $request->course_type) {
            if ($request->course_type === 'ca') {
                $query->where('course_level', 'like', 'ca-%')->where('course_level', 'not like', 'cma-%');
            } elseif ($request->course_type === 'cma') {
                $query->where('course_level', 'like', 'cma-%');
            }
        }

        if ($request->has('location') && $request->location) {
            $query->where('location', $request->location);
        }

        if ($request->has('mode') && $request->mode) {
            $query->where('mode', $request->mode);
        }

        return response()->json($query->orderBy('order')->get());
    }

    public function getCourses()
    {
        return response()->json(Course::with('levels')->where('is_active', true)->orderBy('order')->get());
    }

    public function getCourseBySlug($slug)
    {
        $course = Course::with('levels')->where('slug', $slug)->firstOrFail();
        return response()->json($course);
    }

    public function getCourseLevels(Request $request)
    {
        $query = CourseLevel::where('is_active', true);

        if ($request->has('course_slug')) {
            $query->whereHas('course', function ($q) use ($request) {
                $q->where('slug', $request->course_slug);
            });
        }

        return response()->json($query->orderBy('order')->get());
    }

    public function submitEnquiry(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'phone' => 'required|string|max:20',
            'email' => 'nullable|email|max:255',
            'course_interested' => 'nullable|string|max:255',
            'message' => 'nullable|string|max:1000',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'errors' => $validator->errors()
            ], 422);
        }

        $enquiry = Enquiry::create([
            'name' => $request->name,
            'phone' => $request->phone,
            'email' => $request->email,
            'course_interested' => $request->course_interested,
            'message' => $request->message,
            'status' => 'new',
        ]);

        // Send email notifications
        $adminEmail = config('mail.admin_address', 'support@biswaseducation.com');
        $smtpPass = config('mail.mailers.smtp.password') ?: env('MAIL_PASSWORD');
        $isSmtpConfigured = config('mail.default') !== 'smtp' || !empty($smtpPass);

        if (!$isSmtpConfigured) {
            Log::warning("Admission enquiry (#{$enquiry->id}) recorded, but SMTP MAIL_PASSWORD is not set in backend/.env. Add MAIL_PASSWORD to send live emails to {$adminEmail} and {$enquiry->email}.");
        } else {
            // 1. Send Admin Alert Email
            try {
                if (!empty($adminEmail)) {
                    Mail::to($adminEmail)->send(new AdminEnquiryAlertMail($enquiry));
                }
            } catch (\Throwable $e) {
                Log::error('Failed to send admin enquiry alert email: ' . $e->getMessage(), [
                    'enquiry_id' => $enquiry->id,
                    'admin_email' => $adminEmail,
                ]);
            }

            // 2. Send Thank You Email to User (if valid email was provided)
            if (!empty($enquiry->email) && filter_var($enquiry->email, FILTER_VALIDATE_EMAIL)) {
                try {
                    Mail::to($enquiry->email)->send(new UserThankYouMail($enquiry));
                } catch (\Throwable $e) {
                    Log::error('Failed to send user thank you email: ' . $e->getMessage(), [
                        'enquiry_id' => $enquiry->id,
                        'user_email' => $enquiry->email,
                    ]);
                }
            }
        }

        return response()->json([
            'success' => true,
            'message' => 'Thank you! Your enquiry has been received successfully. We will get back to you shortly.',
            'data' => $enquiry,
        ], 201);
    }

    public function getGallery(Request $request)
    {
        $query = GalleryItem::where('is_active', true);

        if ($request->has('category') && $request->category !== 'all' && $request->category !== '') {
            $cat = strtolower(trim($request->category));
            $query->where(function ($q) use ($cat) {
                $q->whereRaw('LOWER(category) = ?', [$cat])
                  ->orWhereRaw('LOWER(category_label) = ?', [$cat]);
            });
        }

        return response()->json($query->orderBy('order', 'asc')->orderBy('id', 'desc')->get());
    }

    public function getDemoClasses(Request $request)
    {
        $query = DemoClass::where('is_active', true);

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

        return response()->json($query->orderBy('order', 'asc')->orderBy('id', 'desc')->get());
    }
}
