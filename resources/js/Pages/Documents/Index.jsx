import { Link, router } from '@inertiajs/react';
import { useMemo, useState } from 'react';
import AppLayout from '@/Layouts/AppLayout';
import Swal from 'sweetalert2';

const Icon = ({ children, size = 20, className = '' }) => (
    <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
    >
        {children}
    </svg>
);

const Icons = {
    search: <><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></>,
    upload: <><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5M12 3v12"/></>,
    fileText: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h8"/></>,
    sparkle: <><path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3z"/></>,
    empty: <><path d="M4 7.5 12 3l8 4.5v9L12 21l-8-4.5z"/><path d="M4 7.5 12 12l8-4.5M12 12v9"/></>,
};

const formatBytes = (bytes = 0) => {
    if (!bytes) return '0 B';

    const units = ['B', 'KB', 'MB', 'GB'];
    const index = Math.min(
        Math.floor(Math.log(bytes) / Math.log(1024)),
        3
    );

    return `${(bytes / Math.pow(1024, index)).toFixed(index === 0 ? 0 : 1)} ${units[index]}`;
};

const formatDate = (date) => {
    if (!date) return '—';

    return new Date(date).toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
    });
};

const getFileStyle = (extension) => {
    const ext = (extension || '').toLowerCase();

    if (ext === 'pdf') {
        return { label: 'PDF', color: 'text-rose-600 bg-rose-50' };
    }

    if (ext === 'docx') {
        return { label: 'DOCX', color: 'text-blue-600 bg-blue-50' };
    }

    return {
        label: ext.toUpperCase() || 'FILE',
        color: 'text-slate-600 bg-slate-100',
    };
};

const getStatus = (status) => {
    if (status === 'processed') {
        return { label: 'Processed', color: 'text-emerald-700 bg-emerald-50' };
    }

    if (status === 'failed') {
        return { label: 'Failed', color: 'text-rose-700 bg-rose-50' };
    }

    if (status === 'processing') {
        return { label: 'Processing', color: 'text-amber-700 bg-amber-50' };
    }

    return { label: 'Uploaded', color: 'text-blue-700 bg-blue-50' };
};

export default function Index({ documents }) {
    const [search, setSearch] = useState('');
    const [typeFilter, setTypeFilter] = useState('all');

    const rows = documents?.data || [];

    const filteredDocuments = useMemo(() => {
        return rows.filter((doc) => {
            const matchesSearch = (doc.original_name || '')
                .toLowerCase()
                .includes(search.toLowerCase());

            const matchesType =
                typeFilter === 'all' ||
                (doc.extension || '').toLowerCase() === typeFilter;

            return matchesSearch && matchesType;
        });
    }, [rows, search, typeFilter]);

    // Download document from private storage.
    const handleDownload = (doc) => {
        window.location.href = route('documents.download', doc.id);
    };

    // Delete document after user confirmation.
    const handleDelete = async (doc) => {
        const result = await Swal.fire({
            title: 'Delete document?',
            text: `Are you sure you want to delete "${doc.original_name}"? This action cannot be undone.`,
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#DC2626',
            cancelButtonColor: '#64748B',
            confirmButtonText: 'Yes, delete it',
            cancelButtonText: 'Cancel',
            reverseButtons: true,
        });

        if (!result.isConfirmed) return;

        router.delete(route('documents.destroy', doc.id), {
            preserveScroll: true,

            onSuccess: () => {
                Swal.fire({
                    title: 'Deleted!',
                    text: 'Your document has been deleted successfully.',
                    icon: 'success',
                    confirmButtonColor: '#147F83',
                });
            },

            onError: () => {
                Swal.fire({
                    title: 'Error',
                    text: 'Unable to delete the document. Please try again.',
                    icon: 'error',
                    confirmButtonColor: '#147F83',
                });
            },
        });
    };

    return (
        <AppLayout
            title="My Documents"
            subtitle="Manage your document library"
            active="documents"
        >
            <div className="mx-auto max-w-[1500px] px-5 py-8 sm:px-8 lg:px-10 lg:py-10">

                {/* Page Heading */}
                <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                    <div>
                        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#BCECE5] bg-[#E9F8F6] px-3 py-1.5 text-[11px] font-semibold text-[#087F73]">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#16B8A6]" />
                            DOCUMENT LIBRARY
                        </div>

                        <h1 className="text-3xl font-bold tracking-tight text-[#172B3A] sm:text-4xl">
                            My Documents
                        </h1>

                        <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500">
                            Manage your uploaded files and keep your knowledge organized in one place.
                        </p>
                    </div>

                    <Link
                        href="/dashboard"
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#163A4A] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#214E60]"
                    >
                        <Icon size={17}>{Icons.upload}</Icon>
                        Upload Document
                    </Link>
                </div>

                {/* Statistics */}
                <div className="mb-6 grid gap-4 sm:grid-cols-3">
                    <div className="rounded-2xl border border-slate-200 bg-white p-5">
                        <p className="text-xs font-medium text-slate-400">Total Documents</p>
                        <p className="mt-2 text-2xl font-bold text-[#172B3A]">
                            {documents?.total || 0}
                        </p>
                        <p className="mt-1 text-xs text-slate-400">Files in your workspace</p>
                    </div>

                    <div className="rounded-2xl border border-slate-200 bg-white p-5">
                        <p className="text-xs font-medium text-slate-400">Current Page</p>
                        <p className="mt-2 text-2xl font-bold text-[#172B3A]">
                            {documents?.current_page || 1}
                            <span className="text-sm font-medium text-slate-400">
                                {' '}/ {documents?.last_page || 1}
                            </span>
                        </p>
                        <p className="mt-1 text-xs text-slate-400">Document pages</p>
                    </div>

                    <div className="rounded-2xl border border-slate-200 bg-white p-5">
                        <p className="text-xs font-medium text-slate-400">Showing</p>
                        <p className="mt-2 text-2xl font-bold text-[#172B3A]">
                            {filteredDocuments.length}
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                            Matching documents on this page
                        </p>
                    </div>
                </div>

                {/* Documents Table */}
                <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

                    <div className="flex flex-col gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                        <div>
                            <h2 className="text-base font-bold text-[#172B3A]">
                                All Documents
                            </h2>
                            <p className="mt-1 text-xs text-slate-400">
                                Your uploaded files, in one place.
                            </p>
                        </div>

                        <div className="flex flex-col gap-3 sm:flex-row">
                            <div className="relative">
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                                    <Icon size={17}>{Icons.search}</Icon>
                                </span>

                                <input
                                    type="search"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    placeholder="Search documents..."
                                    className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-[#20BFAE] focus:ring-2 focus:ring-[#20BFAE]/10 sm:w-56"
                                />
                            </div>

                            <select
                                value={typeFilter}
                                onChange={(e) => setTypeFilter(e.target.value)}
                                className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600 outline-none focus:border-[#20BFAE]"
                            >
                                <option value="all">All file types</option>
                                <option value="pdf">PDF</option>
                                <option value="docx">DOCX</option>
                                <option value="txt">TXT</option>
                            </select>
                        </div>
                    </div>

                    {filteredDocuments.length > 0 ? (
                        <>
                            <div className="overflow-x-auto">
                                <table className="w-full min-w-[900px] text-left">
                                    <thead className="bg-slate-50/80">
                                        <tr className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                                            <th className="px-6 py-4">Document</th>
                                            <th className="px-6 py-4">File Type</th>
                                            <th className="px-6 py-4">Uploaded</th>
                                            <th className="px-6 py-4">Size</th>
                                            <th className="px-6 py-4">Status</th>
                                            <th className="px-6 py-4">Actions</th>
                                        </tr>
                                    </thead>

                                    <tbody className="divide-y divide-slate-100">
                                        {filteredDocuments.map((doc) => {
                                            const fileStyle = getFileStyle(doc.extension);
                                            const status = getStatus(doc.status);

                                            return (
                                                <tr
                                                    key={doc.id}
                                                    className="transition hover:bg-slate-50/70"
                                                >
                                                    <td className="px-6 py-4">
                                                        <div className="flex items-center gap-3">
                                                            <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${fileStyle.color}`}>
                                                                <Icon size={20}>{Icons.fileText}</Icon>
                                                            </div>

                                                            <div className="min-w-0">
                                                                <p className="max-w-[280px] truncate text-sm font-semibold text-[#172B3A]">
                                                                    {doc.original_name}
                                                                </p>
                                                                <p className="mt-1 text-[11px] text-slate-400">
                                                                    ID: #{doc.id}
                                                                </p>
                                                            </div>
                                                        </div>
                                                    </td>

                                                    <td className="px-6 py-4">
                                                        <span className={`rounded-md px-2.5 py-1 text-[10px] font-bold ${fileStyle.color}`}>
                                                            {fileStyle.label}
                                                        </span>
                                                    </td>

                                                    <td className="px-6 py-4 text-xs text-slate-500">
                                                        {formatDate(doc.created_at)}
                                                    </td>

                                                    <td className="px-6 py-4 text-xs font-medium text-slate-600">
                                                        {formatBytes(doc.size_bytes)}
                                                    </td>

                                                    <td className="px-6 py-4">
                                                        <span className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${status.color}`}>
                                                            {status.label}
                                                        </span>
                                                    </td>

                                                    {/* Download and Delete Actions */}
                                                    <td className="px-6 py-4">
                                                        <div className="flex items-center gap-2">
                                                            <button
                                                                type="button"
                                                                onClick={() => handleDownload(doc)}
                                                                className="rounded-lg border border-[#BCECE5] px-3 py-2 text-xs font-semibold text-[#087F73] transition hover:bg-[#E9F8F6]"
                                                            >
                                                                Download
                                                            </button>

                                                            <button
                                                                type="button"
                                                                onClick={() => handleDelete(doc)}
                                                                className="rounded-lg border border-rose-200 px-3 py-2 text-xs font-semibold text-rose-600 transition hover:bg-rose-50"
                                                            >
                                                                Delete
                                                            </button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>

                            {/* Pagination */}
                            <div className="flex flex-col gap-3 border-t border-slate-100 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
                                <p className="text-xs text-slate-400">
                                    Showing {documents?.from || 0}–{documents?.to || 0} of {documents?.total || 0} documents
                                </p>

                                <div className="flex flex-wrap items-center gap-1">
                                    {(documents?.links || []).map((link, index) => {
                                        const label = link.label
                                            .replace('&laquo;', '«')
                                            .replace('&raquo;', '»')
                                            .replace(/<[^>]*>/g, '');

                                        return (
                                            <button
                                                key={index}
                                                disabled={!link.url}
                                                onClick={() => link.url && router.visit(link.url)}
                                                className={`min-w-9 rounded-lg px-3 py-2 text-xs font-semibold transition ${
                                                    link.active
                                                        ? 'bg-[#147F83] text-white'
                                                        : link.url
                                                            ? 'text-slate-500 hover:bg-slate-100'
                                                            : 'cursor-not-allowed text-slate-300'
                                                }`}
                                            >
                                                {label}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        </>
                    ) : (
                        <div className="px-6 py-16 text-center">
                            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E9F8F6] text-[#16B8A6]">
                                <Icon size={30}>{Icons.empty}</Icon>
                            </div>

                            <h3 className="mt-5 text-lg font-bold text-[#172B3A]">
                                {rows.length === 0
                                    ? 'No documents yet'
                                    : 'No matching documents'}
                            </h3>

                            <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-400">
                                {rows.length === 0
                                    ? 'Upload your first document to start building your personal AI knowledge library.'
                                    : 'Try changing your search term or file type filter.'}
                            </p>

                            {rows.length === 0 && (
                                <Link
                                    href="/dashboard"
                                    className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#163A4A] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#214E60]"
                                >
                                    <Icon size={17}>{Icons.upload}</Icon>
                                    Upload your first document
                                </Link>
                            )}
                        </div>
                    )}
                </section>

                {/* AI Information */}
                <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#BCECE5] bg-[#E9F8F6]/60 p-4">
                    <div className="mt-0.5 text-[#087F73]">
                        <Icon size={19}>{Icons.sparkle}</Icon>
                    </div>

                    <div>
                        <p className="text-sm font-semibold text-[#163A4A]">
                            Your AI knowledge library
                        </p>
                        <p className="mt-1 text-xs leading-5 text-slate-500">
                            Document uploads are stored privately in your account.
                            AI-powered document processing and question answering
                            will be added in the next development milestone.
                        </p>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}