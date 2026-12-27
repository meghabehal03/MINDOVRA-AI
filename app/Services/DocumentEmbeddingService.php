<?php

namespace App\Services;

use App\Models\Document;
use Illuminate\Support\Facades\DB;
use RuntimeException;

class DocumentEmbeddingService
{
    public function __construct(
        private GeminiService $gemini
    ) {}

    public function generateForDocument(Document $document): int
    {
        $chunks = $document->chunks()
            ->whereNull('embedding')
            ->orderBy('chunk_index')
            ->get();

        $processed = 0;

        foreach ($chunks as $chunk) {
            $vector = $this->gemini->generateEmbedding(
                $chunk->content
            );

            if (count($vector) !== 768) {
                throw new RuntimeException(
                    'Invalid embedding dimensions returned by Gemini.'
                );
            }

            DB::transaction(function () use ($chunk, $vector) {
                $chunk->update([
                    'embedding' => $vector,
                    'embedding_model' => config(
                        'services.gemini.embedding_model'
                    ),
                ]);
            });

            $processed++;
        }

        return $processed;
    }
}