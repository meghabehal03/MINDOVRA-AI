<?php

namespace App\Jobs;

use App\Models\Document;
use App\Services\DocumentEmbeddingService;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use Throwable;

class GenerateDocumentEmbeddingsJob implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    public int $tries = 3;

    public int $timeout = 180;

    public array $backoff = [10, 30, 60];

    public function __construct(public Document $document) {}

    public function handle(
        DocumentEmbeddingService $embeddingService
    ): void {
        $document = $this->document->fresh();

        if (!$document || $document->status !== 'processed') {
            return;
        }

        $embeddingService->generateForDocument($document);
    }

    public function failed(Throwable $exception): void
    {
        report($exception);
    }
}
