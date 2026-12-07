<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Course extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'slug',
        'subtitle',
        'category',
        'short_description',
        'full_description',
        'duration',
        'features',
        'badge',
        'icon',
        'video_url',
        'order',
        'is_active',
    ];

    protected $casts = [
        'features' => 'array',
        'is_active' => 'boolean',
    ];

    public function levels()
    {
        return $this->hasMany(CourseLevel::class)->orderBy('order');
    }
}

