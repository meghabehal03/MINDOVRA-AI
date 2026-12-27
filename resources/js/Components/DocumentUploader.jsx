
import { useRef, useState } from 'react';
import { useForm } from '@inertiajs/react';

export default function DocumentUploader() {
    const fileInputRef = useRef(null);
    const [isDragging, setIsDragging] = useState(false);
    const [selectedFile, setSelectedFile] = useState(null);

    const { data, setData, post, processing, progress, errors, reset } =
        useForm({
            file: null,
        });

    const handleFile = (file) => {
        if (!file) return;

        const allowedExtensions = ['pdf', 'docx', 'txt'];
        const extension = file.name.split('.').pop().toLowerCase();

        if (!allowedExtensions.includes(extension)) {
            setSelectedFile(null);
            setData('file', null);
            return;
        }

        if (file.size > 20 * 1024 * 1024) {
            setSelectedFile(null);
            setData('file', null);
            return;
        }

        setSelectedFile(file);
        setData('file', file);
    };

    const handleDrop = (event) => {
        event.preventDefault();
        setIsDragging(false);

        const file = event.dataTransfer.files?.[0];
        handleFile(file);
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        if (!data.file || processing) return;

        post('/documents', {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => {
                reset();
                setSelectedFile(null);

                if (fileInputRef.current) {
                    fileInputRef.current.value = '';
                }
            },
        });
    };

    const formatSize = (bytes) => {
        return bytes >= 1024 * 1024
            ? `${(bytes / (1024 * 1024)).toFixed(2)} MB`
            : `${(bytes / 1024).toFixed(1)} KB`;
    };

    return (
        <div className="w-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-5">
                <h3 className="text-lg font-semibold text-slate-900">
                    Upload your documents
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                    Add documents to start building your AI knowledge base.
                </p>
            </div>

            <form onSubmit={handleSubmit}>
                <div
                    onDragOver={(event) => {
                        event.preventDefault();
                        setIsDragging(true);
                    }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current?.click()}
                    className={`cursor-pointer rounded-xl border-2 border-dashed p-8 text-center transition ${
                        isDragging
                            ? 'border-teal-500 bg-teal-50'
                            : 'border-slate-300 bg-slate-50 hover:border-teal-400 hover:bg-teal-50/50'
                    }`}
                >
                    <input
                        ref={fileInputRef}
                        type="file"
                        accept=".pdf,.docx,.txt"
                        className="hidden"
                        onChange={(event) =>
                            handleFile(event.target.files?.[0])
                        }
                    />

                    <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-100 text-teal-700">
                        <svg
                            className="h-7 w-7"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth="1.7"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M12 16V4m0 0L7 9m5-5l5 5M4 16.5v2A1.5 1.5 0 005.5 20h13a1.5 1.5 0 001.5-1.5v-2"
                            />
                        </svg>
                    </div>

                    <p className="font-medium text-slate-800">
                        Drop your file here or{' '}
                        <span className="text-teal-600">browse</span>
                    </p>

                    <p className="mt-2 text-xs text-slate-500">
                        PDF, DOCX or TXT · Maximum 20 MB
                    </p>
                </div>

                {selectedFile && (
                    <div className="mt-4 flex items-center justify-between rounded-xl border border-slate-200 p-4">
                        <div className="min-w-0">
                            <p className="truncate text-sm font-medium text-slate-800">
                                {selectedFile.name}
                            </p>
                            <p className="mt-1 text-xs text-slate-500">
                                {formatSize(selectedFile.size)}
                            </p>
                        </div>

                        <button
                            type="button"
                            disabled={processing}
                            onClick={() => {
                                setSelectedFile(null);
                                setData('file', null);

                                if (fileInputRef.current) {
                                    fileInputRef.current.value = '';
                                }
                            }}
                            className="ml-3 text-sm text-red-500 hover:text-red-700 disabled:opacity-50"
                        >
                            Remove
                        </button>
                    </div>
                )}

                {errors.file && (
                    <p className="mt-3 text-sm text-red-600">
                        {errors.file}
                    </p>
                )}

                {progress && (
                    <div className="mt-4">
                        <div className="mb-2 flex justify-between text-xs text-slate-500">
                            <span>Uploading document...</span>
                            <span>{progress.percentage}%</span>
                        </div>

                        <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                            <div
                                className="h-full rounded-full bg-teal-500 transition-all"
                                style={{ width: `${progress.percentage}%` }}
                            />
                        </div>
                    </div>
                )}

                <button
                    type="submit"
                    disabled={!data.file || processing}
                    className="mt-5 w-full rounded-xl bg-teal-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {processing ? 'Uploading...' : 'Upload document'}
                </button>
            </form>
        </div>
    );
}
