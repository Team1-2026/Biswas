<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('demo_classes', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->string('course')->default('CA'); // CA, CMA, Integrated, General
            $table->string('subject')->nullable();
            $table->string('faculty_name')->nullable();
            $table->string('video_url');
            $table->string('duration')->nullable();
            $table->text('description')->nullable();
            $table->integer('order')->default(0);
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('demo_classes');
    }
};
