<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreMessageRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user() !== null;
    }

    public function rules(): array
    {
        return [
            'content' => [
                'required',
                'string',
                'min:1',
                'max:10000',
            ],
        ];
    }

    public function messages(): array
    {
        return [
            'content.required' => 'Please enter your message.',
            'content.max' => 'Your message cannot exceed 10,000 characters.',
        ];
    }
}