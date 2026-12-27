<?php

namespace App\Services;

use App\Models\DocumentChunk;
use App\Models\User;
use Illuminate\Support\Collection;
use InvalidArgumentException;

class DocumentSearchService
{
    public function __construct(
        private GeminiService $gemini,
        private SimilarityService $similarity
    ) {}

    public function search(
        User $user,
        string $query,
        int $limit = 5
    ): Collection {
        $query = trim($query);

        if ($query === '') {
            throw new InvalidArgumentException(
                'Search query cannot be empty.'
            );
        }

        $limit = max(1, min($limit, 20));

        // Convert the user's question into an embedding.
        $queryEmbedding = $this->gemini->generateEmbedding($query);

        // Fetch only this user's chunks with generated embeddings.
        $chunks = DocumentChunk::query()
            ->with('document:id,original_name')
            ->where('user_id', $user->id)
            ->whereNotNull('embedding')
            ->get();

        // Calculate semantic similarity for each chunk.
        return $chunks
            ->map(function (DocumentChunk $chunk) use ($queryEmbedding) {
                $score = $this->similarity->cosineSimilarity(
                    $queryEmbedding,
                    $chunk->embedding
                );

                $chunk->setAttribute('similarity_score', $score);

                return $chunk;
            })
            ->sortByDesc('similarity_score')
            ->take($limit)
            ->values();
    }
}
