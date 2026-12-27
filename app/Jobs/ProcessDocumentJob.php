<?php

namespace App\Jobs;

use App\Models\Document;
use App\Services\DocumentProcessingService;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use Throwable;

class ProcessDocumentJob implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    public int $tries = 3;

    public int $timeout = 120;

    public array $backoff = [10, 30, 60];

    public function __construct(
        public Document $document
    ) {}

    public function handle(
        DocumentProcessingService $processingService
    ): void {
        $processingService->process($this->document);
    }

    public function failed(Throwable $exception): void
    {
        $this->document->update([
            'status' => 'failed',
            'failure_reason' => $exception->getMessage(),
        ]);
    }
}

