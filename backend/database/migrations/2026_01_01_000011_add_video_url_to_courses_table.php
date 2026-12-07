<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (!Schema::hasColumn('courses', 'video_url')) {
            Schema::table('courses', function (Blueprint $table) {
                $table->string('video_url')->nullable()->after('icon');
            });
        }
    }

    public function down(): void
    {
        if (Schema::hasColumn('courses', 'video_url')) {
            Schema::table('courses', function (Blueprint $table) {
                $table->dropColumn('video_url');
            });
        }
    }
};
