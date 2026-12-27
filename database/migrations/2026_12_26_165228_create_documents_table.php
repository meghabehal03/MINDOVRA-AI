
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('documents', function (Blueprint $table) {
            $table->id();

            // Document ownership
            $table->foreignId('user_id')
                ->constrained()
                ->cascadeOnDelete();

            // Original file information
            $table->string('original_name');
            $table->string('disk')->default('local');
            $table->string('file_path');
            $table->string('mime_type', 150);
            $table->string('extension', 20);
            $table->unsignedBigInteger('size_bytes');

            // File integrity and processing
            $table->string('checksum', 64)->nullable();
            $table->string('status', 30)->default('uploaded');
            $table->text('failure_reason')->nullable();
            $table->timestamp('processed_at')->nullable();

            // Extensible document metadata
            $table->json('metadata')->nullable();

            $table->timestamps();
            $table->softDeletes();

            // Query optimization
            $table->index(['user_id', 'status']);
            $table->index(['user_id', 'created_at']);
            $table->unique(['user_id', 'checksum']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('documents');
    }
};
