<?php

namespace App\Services;

use App\Models\Document;
use Illuminate\Support\Facades\DB;
use RuntimeException;
use Throwable;

class DocumentProcessingService
{
    public function __construct(
        private DocumentTextExtractor $extractor,
        private DocumentChunker $chunker
    ) {}

    public function process(Document $document): int
    {
        $document->update([
            'status' => 'processing',
            'failure_reason' => null,
        ]);

        try {
            // Step 1: Extract document text.
            $text = $this->extractor->extract($document);

            // Step 2: Divide text into chunks.
            $chunks = $this->chunker->split($text);

            if (empty($chunks)) {
                throw new RuntimeException(
                    'No readable content available for processing.'
                );
            }

            // Step 3: Replace previous chunks and save new chunks.
            DB::transaction(function () use ($document, $chunks) {
                $document->chunks()->delete();

                foreach ($chunks as $index => $content) {
                    $document->chunks()->create([
                        'user_id' => $document->user_id,
                        'chunk_index' => $index,
                        'content' => $content,
                        'metadata' => [
                            'character_count' => mb_strlen($content),
                        ],
                    ]);
                }

                $document->update([
                    'status' => 'processed',
                    'processed_at' => now(),
                    'failure_reason' => null,
                ]);
            });

            return count($chunks);

        } catch (Throwable $exception) {
            $document->update([
                'status' => 'failed',
                'failure_reason' => $exception->getMessage(),
            ]);

            throw $exception;
        }
    }
}
