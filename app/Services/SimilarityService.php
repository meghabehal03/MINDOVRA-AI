<?php

namespace App\Services;

use InvalidArgumentException;

class SimilarityService
{
    public function cosineSimilarity(
        array $vectorA,
        array $vectorB
    ): float {
        if (count($vectorA) !== count($vectorB)) {
            throw new InvalidArgumentException(
                'Embedding dimensions must match.'
            );
        }

        $dotProduct = 0.0;
        $magnitudeA = 0.0;
        $magnitudeB = 0.0;

        foreach ($vectorA as $index => $value) {
            $a = (float) $value;
            $b = (float) $vectorB[$index];

            $dotProduct += $a * $b;
            $magnitudeA += $a * $a;
            $magnitudeB += $b * $b;
        }

        if ($magnitudeA == 0.0 || $magnitudeB == 0.0) {
            return 0.0;
        }

        return $dotProduct / (
            sqrt($magnitudeA) * sqrt($magnitudeB)
        );
    }
}
