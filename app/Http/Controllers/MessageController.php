<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreMessageRequest;
use App\Models\Conversation;
use App\Services\DocumentChatService;
use Illuminate\Foundation\Auth\Access\AuthorizesRequests;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Throwable;

class MessageController extends Controller
{
    use AuthorizesRequests;

    public function store(
        StoreMessageRequest $request,
        Conversation $conversation,
        DocumentChatService $chatService
    ): RedirectResponse {
        $this->authorize('update', $conversation);

        $question = trim($request->validated('content'));

        try {
            // Generate the AI answer using the existing RAG pipeline.
            $result = $chatService->ask(
                $request->user(),
                $question
            );

            // Save both messages after successful AI generation.
            DB::transaction(function () use (
                $conversation,
                $question,
                $result
            ) {
                $conversation->messages()->create([
                    'role' => 'user',
                    'content' => $question,
                ]);

                $conversation->messages()->create([
                    'role' => 'assistant',
                    'content' => $result['answer'],
                    'sources' => $result['sources'],
                    'model' => config('services.gemini.chat_model'),
                ]);

                // Use the first question as the conversation title.
                if ($conversation->messages()->count() === 2) {
                    $conversation->update([
                        'title' => Str::limit($question, 60),
                    ]);
                }

                $conversation->touch();
            });

            return back()->with(
                'success',
                'Response generated successfully.'
            );

        } catch (Throwable $exception) {
            report($exception);

            return back()->withErrors([
                'content' => 'Unable to generate a response. Please try again.',
            ]);
        }
    }
}
