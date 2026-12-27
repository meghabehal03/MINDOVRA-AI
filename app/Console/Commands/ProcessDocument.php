<?php

namespace App\Console\Commands;

use App\Jobs\ProcessDocumentJob;
use App\Models\Document;
use Illuminate\Console\Command;

class ProcessDocument extends Command
{
    protected $signature = 'documents:process {id}';

    protected $description = 'Dispatch a document for background processing';

    public function handle(): int
    {
        $document = Document::find($this->argument('id'));

        if (!$document) {
            $this->error('Document not found.');

            return self::FAILURE;
        }

        ProcessDocumentJob::dispatch($document);

        $this->info('Document processing job dispatched successfully.');
        $this->info('Document: ' . $document->original_name);

        return self::SUCCESS;
    }
}
