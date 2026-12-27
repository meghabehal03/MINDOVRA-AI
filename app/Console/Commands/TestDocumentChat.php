<?php

namespace App\Console\Commands;

use App\Models\User;
use App\Services\DocumentChatService;
use Illuminate\Console\Command;
use Throwable;

class TestDocumentChat extends Command
{
    protected $signature = 'documents:test-chat {user_id} {question}';

    protected $description = 'Test document-based AI question answering';

    public function handle(DocumentChatService $chatService): int
    {
        $user = User::find($this->argument('user_id'));

        if (!$user) {
            $this->error('User not found.');

            return self::FAILURE;
        }

        try {
            $result = $chatService->ask(
                $user,
                $this->argument('question')
            );

            $this->newLine();
            $this->info('MINDOVRA AI ANSWER');
            $this->line('--------------------------------');

            $this->line($result['answer']);

            $this->newLine();
            $this->info('SOURCE REFERENCES');
            $this->line('--------------------------------');

            foreach ($result['sources'] as $source) {
                $this->line(
                    "Document: {$source['document_name']}"
                );

                $this->line(
                    "Chunk: {$source['chunk_index']}"
                );

                $this->line(
                    "Similarity: {$source['similarity_score']}"
                );

                $this->newLine();
            }

            return self::SUCCESS;

        } catch (Throwable $exception) {
            report($exception);

            $this->error($exception->getMessage());

            return self::FAILURE;
        }
    }
}
