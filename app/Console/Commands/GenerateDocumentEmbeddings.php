<?php

namespace App\Console\Commands;

use App\Models\Document;
use App\Services\DocumentEmbeddingService;
use Illuminate\Console\Command;
use Throwable;

class GenerateDocumentEmbeddings extends Command
{
    protected $signature = 'documents:generate-embeddings {id}';

    protected $description = 'Generate Gemini embeddings for document chunks';

    public function handle(
        DocumentEmbeddingService $service
    ): int {
        $document = Document::find($this->argument('id'));

        if (!$document) {
            $this->error('Document not found.');

            return self::FAILURE;
        }

        try {
            $count = $service->generateForDocument($document);

            $this->info("Successfully generated {$count} embeddings.");

            return self::SUCCESS;
        } catch (Throwable $exception) {
            report($exception);

            $this->error('Embedding generation failed: ' . $exception->getMessage());

            return self::FAILURE;
        }
    }
}
