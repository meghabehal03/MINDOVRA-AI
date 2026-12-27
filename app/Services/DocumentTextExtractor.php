<?php

namespace App\Services;

use App\Models\Document;
use Illuminate\Support\Facades\Storage;
use PhpOffice\PhpWord\IOFactory;
use PhpOffice\PhpWord\Element\TextBreak;
use Smalot\PdfParser\Parser;
use RuntimeException;

class DocumentTextExtractor
{
    public function extract(Document $document): string
    {
        $disk = Storage::disk($document->disk);

        if (!$disk->exists($document->file_path)) {
            throw new RuntimeException('Document file not found.');
        }

        $fullPath = $disk->path($document->file_path);

        $text = match (strtolower($document->extension)) {
            'pdf' => $this->extractPdf($fullPath),
            'docx' => $this->extractDocx($fullPath),
            'txt' => $this->extractTxt($fullPath),
            default => throw new RuntimeException(
                'Unsupported document format.'
            ),
        };

        $text = trim($text);

        if ($text === '') {
            throw new RuntimeException(
                'No readable text found in this document.'
            );
        }

        return $text;
    }

    /**
     * Extract text from PDF.
     */
    private function extractPdf(string $path): string
    {
        $parser = new Parser();

        return $parser->parseFile($path)->getText();
    }

    /**
     * Extract text from DOCX including nested elements and tables.
     */
    private function extractDocx(string $path): string
    {
        $phpWord = IOFactory::load($path);

        $text = [];

        foreach ($phpWord->getSections() as $section) {
            foreach ($section->getElements() as $element) {
                $content = $this->extractElementText($element);

                if ($content !== '') {
                    $text[] = $content;
                }
            }
        }

        return implode("\n", $text);
    }

    /**
     * Recursively extract text from PHPWord elements.
     */
    private function extractElementText($element): string
    {
        if ($element instanceof TextBreak) {
            return "\n";
        }

        $text = '';

        // Handle nested elements such as TextRun and table cells.
        if (method_exists($element, 'getElements')) {
            foreach ($element->getElements() as $child) {
                $text .= $this->extractElementText($child);
            }

            return $text . "\n";
        }

        // Handle tables.
        if (method_exists($element, 'getRows')) {
            foreach ($element->getRows() as $row) {
                foreach ($row->getCells() as $cell) {
                    foreach ($cell->getElements() as $child) {
                        $text .= $this->extractElementText($child);
                    }

                    $text .= "\t";
                }

                $text .= "\n";
            }

            return $text;
        }

        // Handle normal text elements.
        if (method_exists($element, 'getText')) {
            $value = $element->getText();

            if (is_string($value) || is_numeric($value)) {
                return (string) $value;
            }
        }

        return '';
    }

    /**
     * Extract text from TXT.
     */
    private function extractTxt(string $path): string
    {
        $text = file_get_contents($path);

        if ($text === false) {
            throw new RuntimeException('Unable to read TXT file.');
        }

        return $text;
    }
}
