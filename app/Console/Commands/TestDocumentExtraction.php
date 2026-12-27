<?php

namespace App\Console\Commands;

use App\Models\Document;
use App\Services\DocumentTextExtractor;
use Illuminate\Console\Command;
use Throwable;

class TestDocumentExtraction extends Command
{
    protected $signature = 'documents:test-extraction {id}';

    protected $description = 'Test text extraction from an uploaded document';

    public function handle(DocumentTextExtractor $extractor): int
    {
        $document = Document::find($this->argument('id'));

        if (!$document) {
            $this->error('Document not found.');

            return self::FAILURE;
        }

        try {
            $text = $extractor->extract($document);

            $this->info('Text extraction successful!');
            $this->info('Document: ' . $document->original_name);
            $this->info('Extracted characters: ' . mb_strlen($text));

            $this->line('--- Extracted Text Preview ---');
            $this->line(mb_substr($text, 0, 1000));

            return self::SUCCESS;
        } catch (Throwable $exception) {
            $this->error('Extraction failed: ' . $exception->getMessage());

            return self::FAILURE;
        }
    }
}
