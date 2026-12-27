<?php

namespace App\Console\Commands;

use App\Models\User;
use App\Services\DocumentSearchService;
use Illuminate\Console\Command;
use Throwable;

class TestDocumentSearch extends Command
{
    protected $signature = 'documents:test-search {user_id} {query}';

    protected $description = 'Test semantic search across user documents';

    public function handle(DocumentSearchService $searchService): int
    {
        $user = User::find($this->argument('user_id'));

        if (!$user) {
            $this->error('User not found.');

            return self::FAILURE;
        }

        try {
            $results = $searchService->search(
                $user,
                $this->argument('query'),
                5
            );

            if ($results->isEmpty()) {
                $this->warn('No embedded document chunks found.');

                return self::SUCCESS;
            }

            foreach ($results as $result) {
                $this->newLine();

                $this->info(
                    'Document: ' . $result->document->original_name
                );

                $this->line(
                    'Similarity: ' . round(
                        $result->similarity_score,
                        4
                    )
                );

                $this->line(
                    'Chunk: ' . $result->chunk_index
                );

                $this->line(
                    'Content: ' . mb_substr($result->content, 0, 500)
                );
            }

            return self::SUCCESS;

        } catch (Throwable $exception) {
            report($exception);

            $this->error($exception->getMessage());

            return self::FAILURE;
        }
    }
}
