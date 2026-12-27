<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreConversationRequest;
use App\Models\Conversation;
use Illuminate\Foundation\Auth\Access\AuthorizesRequests;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class ConversationController extends Controller
{
    use AuthorizesRequests;

    /**
     * Display the user's conversation history.
     */
    public function index(): Response
    {
        $conversations = request()->user()
            ->conversations()
            ->withCount('messages')
            ->latest('updated_at')
            ->paginate(15);

        return Inertia::render('Chat/Index', [
            'conversations' => $conversations,
        ]);
    }

    /**
     * Create a new conversation.
     */
    public function store(
        StoreConversationRequest $request
    ): RedirectResponse {
        $conversation = $request->user()
            ->conversations()
            ->create([
                'title' => $request->validated('title')
                    ?? 'New Conversation',
            ]);

        return redirect()->route(
            'chat.show',
            $conversation
        );
    }

    /**
     * Display a conversation and its messages.
     */
    public function show(
        Conversation $conversation
    ): Response {
        $this->authorize('view', $conversation);

        $conversation->load([
            'messages' => function ($query) {
                $query->orderBy('created_at');
            },
        ]);

        return Inertia::render('Chat/Show', [
            'conversation' => $conversation,
        ]);
    }

    /**
     * Delete a conversation and its messages.
     */
    public function destroy(
        Conversation $conversation
    ): RedirectResponse {
        $this->authorize('delete', $conversation);

        $conversation->delete();

        return redirect()->route('chat.index')
            ->with('success', 'Conversation deleted successfully.');
    }
}