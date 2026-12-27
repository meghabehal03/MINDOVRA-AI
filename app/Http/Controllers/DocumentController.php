<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreDocumentRequest;
use App\Jobs\ProcessDocumentJob;
use App\Models\Document;
use App\Services\DocumentService;
use Illuminate\Foundation\Auth\Access\AuthorizesRequests;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;
use Throwable;

class DocumentController extends Controller
{
    use AuthorizesRequests;

    public function index(): Response
    {
        $documents = request()->user()
            ->documents()
            ->latest()
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('Documents/Index', [
            'documents' => $documents,
        ]);
    }

    public function store(
        StoreDocumentRequest $request,
        DocumentService $documentService
    ): RedirectResponse {
        try {
            $document = $documentService->upload(
                $request->user(),
                $request->file('file')
            );

            // Automatically process documents in the background.
            if ($document->status !== 'processed') {
                ProcessDocumentJob::dispatch($document);
            }

            return back()->with(
                'success',
                'Document uploaded successfully. Processing has been queued: '
                . $document->original_name
            );

        } catch (Throwable $exception) {
            report($exception);

            return back()->withErrors([
                'file' => 'Document upload failed. Please try again.',
            ]);
        }
    }

    public function download(Document $document)
    {
        $this->authorize('view', $document);

        $disk = Storage::disk($document->disk);

        abort_unless(
            $disk->exists($document->file_path),
            404,
            'Document file not found.'
        );

        return $disk->download(
            $document->file_path,
            $document->original_name
        );
    }

    public function destroy(Document $document)
    {
        $this->authorize('delete', $document);

        $disk = Storage::disk($document->disk);

        $disk->delete($document->file_path);

        $document->forceDelete();

        return back()->with(
            'success',
            'Document deleted successfully.'
        );
    }
}
