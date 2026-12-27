<?php

namespace App\Services;

class DocumentChunker
{
    private int $chunkSize = 1200;

    private int $overlap = 200;

    public function split(string $text): array
    {
        $text = $this->normalize($text);

        if ($text === '') {
            return [];
        }

        $paragraphs = preg_split(
            '/\n\s*\n/',
            $text,
            -1,
            PREG_SPLIT_NO_EMPTY
        );

        $chunks = [];
        $currentChunk = '';

        foreach ($paragraphs as $paragraph) {
            $paragraph = trim($paragraph);

            if ($paragraph === '') {
                continue;
            }

            // Split oversized paragraphs into smaller pieces.
            if (mb_strlen($paragraph) > $this->chunkSize) {
                if ($currentChunk !== '') {
                    $chunks[] = trim($currentChunk);
                    $currentChunk = '';
                }

                $chunks = array_merge(
                    $chunks,
                    $this->splitLongText($paragraph)
                );

                continue;
            }

            $combined = $currentChunk === ''
                ? $paragraph
                : $currentChunk . "\n\n" . $paragraph;

            if (mb_strlen($combined) <= $this->chunkSize) {
                $currentChunk = $combined;
            } else {
                $chunks[] = trim($currentChunk);

                $currentChunk = $this->getOverlap($currentChunk)
                    . "\n\n"
                    . $paragraph;
            }
        }

        if ($currentChunk !== '') {
            $chunks[] = trim($currentChunk);
        }

        return array_values(array_filter(
            $chunks,
            fn ($chunk) => $chunk !== ''
        ));
    }

    private function splitLongText(string $text): array
    {
        $chunks = [];
        $start = 0;
        $length = mb_strlen($text);

        while ($start < $length) {
            $chunk = mb_substr(
                $text,
                $start,
                $this->chunkSize
            );

            $chunks[] = trim($chunk);

            $start += $this->chunkSize - $this->overlap;
        }

        return $chunks;
    }

    private function getOverlap(string $text): string
    {
        return mb_substr(
            $text,
            -$this->overlap
        );
    }

    private function normalize(string $text): string
    {
        $text = str_replace(["\r\n", "\r"], "\n", $text);

        $text = preg_replace('/[ \t]+/', ' ', $text);

        $text = preg_replace('/\n{3,}/', "\n\n", $text);

        return trim($text);
    }
}
