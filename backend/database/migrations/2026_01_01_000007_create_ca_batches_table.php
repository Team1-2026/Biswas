<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('ca_batches', function (Blueprint $table) {
            $table->id();
            $table->string('course_level')->default('ca-foundation'); // ca-foundation, ca-intermediate, ca-final
            $table->string('location')->default('koramangala'); // koramangala, malleshwaram, online, etc.
            $table->string('mode')->default('face-to-face'); // face-to-face, live-online, recorded
            $table->string('start_date');
            $table->string('timing');
            $table->string('exam_attempt');
            $table->string('fee')->default('₹25,000');
            $table->integer('order')->default(0);
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('ca_batches');
    }
};
