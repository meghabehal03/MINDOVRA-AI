<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreDocumentRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user() !== null;
    }

    public function rules(): array
    {
        return [
            'file' => [
                'required',
                'file',
                'mimes:pdf,docx,txt',
                'max:20480',
            ],
        ];
    }

    public function messages(): array
    {
        return [
            'file.required' => 'Please select a document to upload.',
            'file.mimes' => 'Only PDF, DOCX and TXT files are supported.',
            'file.max' => 'The document size cannot exceed 20 MB.',
        ];
    }
}
