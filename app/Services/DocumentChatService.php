<?php

namespace App\Services;

use App\Models\User;
use RuntimeException;

class DocumentChatService
{
    public function __construct(
        private DocumentSearchService $searchService,
        private GeminiService $gemini
    ) {}

    public function ask(User $user, string $question): array
    {
        $question = trim($question);

        if ($question === '') {
            throw new RuntimeException('Please enter a question.');
        }

        $chunks = $this->searchService->search(
            $user,
            $question,
            5
        );

        if ($chunks->isEmpty()) {
            throw new RuntimeException(
                'No processed documents with embeddings were found.'
            );
        }

        $context = $chunks->values()->map(function ($chunk, $index) {
            return "[SOURCE " . ($index + 1) . "]\n"
                . "Document: {$chunk->document->original_name}\n"
                . "Chunk: {$chunk->chunk_index}\n"
                . "Content:\n{$chunk->content}";
        })->all();

        $answer = $this->gemini->generateAnswer(
            $question,
            $context
        );

        $sources = $chunks->groupBy('document_id')
            ->map(function ($documentChunks) {
                $first = $documentChunks->first();

                return [
                    'document_id' => $first->document_id,
                    'document_name' => $first->document->original_name,
                    'chunks' => $documentChunks->map(function ($chunk) {
                        return [
                            'chunk_index' => $chunk->chunk_index,
                            'similarity_score' => round(
                                $chunk->similarity_score,
                                4
                            ),
                            'content' => $chunk->content,
                        ];
                    })->values()->all(),
                ];
            })
            ->values()
            ->all();

        return [
            'answer' => $answer,
            'sources' => $sources,
        ];
    }
}
