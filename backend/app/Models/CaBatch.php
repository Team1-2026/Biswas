<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class CaBatch extends Model
{
    use HasFactory;

    protected $table = 'ca_batches';

    protected $fillable = [
        'course_level',
        'location',
        'mode',
        'start_date',
        'timing',
        'exam_attempt',
        'fee',
        'order',
        'is_active',
    ];

    protected $casts = [
        'is_active' => 'boolean',
    ];
}
