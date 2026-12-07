<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class DemoClass extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'course',
        'subject',
        'faculty_name',
        'video_url',
        'duration',
        'description',
        'order',
        'is_active',
    ];

    protected $casts = [
        'is_active' => 'boolean',
        'order' => 'integer',
    ];
}
