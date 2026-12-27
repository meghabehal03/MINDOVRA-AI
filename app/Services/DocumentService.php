<?php

namespace App\Services;

use App\Models\Document;
use App\Models\User;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;
use Throwable;

class DocumentService
{
    public function upload(User $user, UploadedFile $file): Document
    {
        $checksum = hash_file('sha256', $file->getRealPath());

        if (!$checksum) {
            throw ValidationException::withMessages([
                'file' => 'Unable to verify the uploaded file.',
            ]);
        }

        // Check for an existing document, including soft-deleted records.
        $existingDocument = Document::withTrashed()
            ->where('user_id', $user->id)
            ->where('checksum', $checksum)
            ->first();

        $extension = strtolower($file->getClientOriginalExtension());

        // Reuse an existing record if the same file was uploaded earlier.
        if ($existingDocument) {
            if ($existingDocument->trashed()) {
                $existingDocument->restore();
            }

            return $existingDocument;
        }

        $filename = Str::uuid() . '.' . $extension;
        $directory = 'documents/' . $user->id;

        $path = null;

        try {
            return DB::transaction(function () use (
                $user,
                $file,
                $checksum,
                $filename,
                $directory,
                $extension,
                &$path
            ) {
                $path = Storage::disk('local')->putFileAs(
                    $directory,
                    $file,
                    $filename
                );

                if (!$path) {
                    throw new \RuntimeException(
                        'Document storage operation failed.'
                    );
                }

                return Document::create([
                    'user_id' => $user->id,
                    'original_name' => $file->getClientOriginalName(),
                    'disk' => 'local',
                    'file_path' => $path,
                    'mime_type' => $file->getMimeType() ?? 'application/octet-stream',
                    'extension' => $extension,
                    'size_bytes' => $file->getSize(),
                    'checksum' => $checksum,
                    'status' => 'uploaded',
                ]);
            });
        } catch (Throwable $exception) {
            // Prevent orphaned files if database creation fails.
            if ($path) {
                Storage::disk('local')->delete($path);
            }

            throw $exception;
        }
    }
}
