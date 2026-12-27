<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\DocumentController;
use App\Http\Controllers\ConversationController;
use App\Http\Controllers\MessageController;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

Route::get('/dashboard', function () {
    $user = auth()->user();

    $documents = $user->documents()
        ->latest()
        ->take(5)
        ->get();

    $totalDocuments = $user->documents()->count();

    $totalStorage = $user->documents()->sum('size_bytes');

    return Inertia::render('Dashboard', [
        'documents' => $documents,
        'stats' => [
            'total_documents' => $totalDocuments,
            'total_storage' => $totalStorage,
            'processed_documents' => $user->documents()
                ->where('status', 'processed')
                ->count(),
        ],
    ]);
})->middleware(['auth', 'verified'])->name('dashboard');
Route::middleware(['auth'])->group(function () {
    Route::get('/documents', [DocumentController::class, 'index'])
        ->name('documents.index');

    Route::post('/documents', [DocumentController::class, 'store'])
        ->name('documents.store');
       
});
 Route::get('/documents/{document}/download', [DocumentController::class, 'download'])
    ->name('documents.download');

Route::delete('/documents/{document}', [DocumentController::class, 'destroy'])
    ->name('documents.destroy');
Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});
Route::get('/chat', [ConversationController::class, 'index'])
    ->name('chat.index');

Route::post('/chat', [ConversationController::class, 'store'])
    ->name('chat.store');

Route::get('/chat/{conversation}', [ConversationController::class, 'show'])
    ->name('chat.show');

Route::delete('/chat/{conversation}', [ConversationController::class, 'destroy'])
    ->name('chat.destroy');

Route::post('/chat/{conversation}/messages', [MessageController::class, 'store'])
    ->name('chat.messages.store');
require __DIR__.'/auth.php';
