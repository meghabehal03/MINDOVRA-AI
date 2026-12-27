
import { Link } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import DocumentUploader from '@/Components/DocumentUploader';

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
    file: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/></>,
    chat: <><path d="M21 11.5a8.5 8.5 0 0 1-12.3 7.6L3 21l1.9-5.7A8.5 8.5 0 1 1 21 11.5z"/><path d="M8 11h8M8 15h5"/></>,
    upload: <><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5M12 3v12"/></>,
    sparkle: <><path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3z"/><path d="m19 14 1.2 2.8L23 18l-2.8 1.2L19 22l-1.2-2.8L15 18l2.8-1.2L19 14z"/></>,
};

const formatBytes = (bytes = 0) => {
    const size = Number(bytes) || 0;

    if (size === 0) return '0 MB';
    if (size < 1024 * 1024) return `${(size / 1024).toFixed(1)} KB`;

    return `${(size / (1024 * 1024)).toFixed(2)} MB`;
};

const formatDate = (date) => {
    if (!date) return '—';

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return '—';

    return parsedDate.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
    });
};

const getFileType = (extension) => {
    const types = {
        pdf: 'PDF',
        docx: 'DOCX',
        txt: 'TXT',
    };

    return types[extension?.toLowerCase()] || 'FILE';
};

const getStatusStyle = (status) => {
    switch (status) {
        case 'processed':
            return 'bg-emerald-50 text-emerald-700';
        case 'failed':
            return 'bg-red-50 text-red-600';
        default:
            return 'bg-amber-50 text-amber-700';
    }
};

export default function Dashboard({ documents = [], stats = {} }) {
    return (
        <AppLayout
            title="Overview"
            subtitle="Your intelligent workspace"
            active="overview"
        >
            <div className="mx-auto max-w-[1500px] px-5 py-8 sm:px-8 lg:px-10 lg:py-10">

                {/* WELCOME */}
                <section className="mb-9">
                    <p className="mb-2 text-[10px] font-bold uppercase tracking-[2.5px] text-[#0F9F91]">
                        MINDOVRA AI WORKSPACE
                    </p>

                    <h2 className="text-3xl font-bold tracking-tight text-[#142A3A] sm:text-[36px]">
                        Welcome back.
                    </h2>

                    <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500">
                        Your knowledge deserves more. Organize your documents,
                        discover insights and get intelligent answers with AI.
                    </p>
                </section>

                {/* HERO */}
                <section className="relative mb-8 overflow-hidden rounded-[24px] bg-gradient-to-r from-[#102B3C] via-[#12515B] to-[#087F80] p-7 text-white shadow-xl shadow-[#164D5A]/10 sm:p-10">

                    <div className="pointer-events-none absolute -right-20 -top-36 h-[400px] w-[400px] rounded-full border-[55px] border-white/[0.05]"/>
                    <div className="pointer-events-none absolute -bottom-40 right-48 h-[300px] w-[300px] rounded-full bg-[#36D9C2]/10 blur-3xl"/>

                    <div className="relative z-10 max-w-2xl">
                        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#8DECE0]/20 bg-white/[0.08] px-3 py-1.5 text-[10px] font-semibold tracking-wide text-[#A5F3E8]">
                            <Icon size={14}>{Icons.sparkle}</Icon>
                            INTELLIGENT DOCUMENT ASSISTANT
                        </div>

                        <h3 className="text-2xl font-bold leading-tight sm:text-[34px]">
                            Your documents.<br/>
                            Your knowledge. One AI workspace.
                        </h3>

                        <p className="mt-4 max-w-lg text-sm leading-7 text-[#D1EAE9]">
                            Ask questions, understand complex information
                            and discover insights hidden inside your documents.
                        </p>

                        <div className="mt-7 inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-xs font-semibold text-white/80">
                            <Icon size={16}>{Icons.sparkle}</Icon>
                            AI Assistant
                            <span className="ml-2 rounded-md bg-white/10 px-2 py-1 text-[9px] uppercase tracking-wide">
                            </span>
                        </div>
                    </div>
                </section>

                {/* STATS */}
                <section className="mb-9 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {[
                        {
                            label: 'Total Documents',
                            value: stats.total_documents ?? 0,
                            sub: 'Documents in your library',
                            icon: 'file',
                            color: 'bg-[#E5F7F3] text-[#119C8B]'
                        },
                        {
                            label: 'AI Conversations',
                            value: 0,
                            sub: 'Questions answered',
                            icon: 'chat',
                            color: 'bg-[#EAF2FC] text-[#3979B9]'
                        },
                        {
                            label: 'Storage Used',
                            value: formatBytes(stats.total_storage ?? 0),
                            sub: 'Your document storage',
                            icon: 'upload',
                            color: 'bg-[#F0EDFA] text-[#8064B7]'
                        }
                    ].map(stat => (
                        <div
                            key={stat.label}
                            className="rounded-2xl border border-slate-200/70 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md"
                        >
                            <div className="flex items-center justify-between">
                                <p className="text-[12px] font-medium text-slate-500">
                                    {stat.label}
                                </p>

                                <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${stat.color}`}>
                                    <Icon>{Icons[stat.icon]}</Icon>
                                </div>
                            </div>

                            <p className="mt-5 text-[32px] font-bold tracking-tight text-[#172B3A]">
                                {stat.value}
                            </p>

                            <p className="mt-1 text-[11px] text-slate-400">
                                {stat.sub}
                            </p>
                        </div>
                    ))}
                </section>

                {/* UPLOAD AND GUIDE */}
                <section className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">

                    <div className="rounded-2xl border border-slate-200/70 bg-white p-6 shadow-sm sm:p-8">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                            <div>
                                <h3 className="text-[17px] font-bold text-[#172B3A]">
                                    Your document library
                                </h3>
                                <p className="mt-2 text-xs text-slate-400">
                                    Upload files to build your AI knowledge base.
                                </p>
                            </div>

                            <span className="rounded-lg bg-[#E8F8F5] px-3 py-2 text-[10px] font-semibold text-[#138E80]">
                                DOCUMENT CENTER
                            </span>
                        </div>

                        <div className="mt-7">
                            <DocumentUploader />
                        </div>
                    </div>

                    <div className="rounded-2xl border border-slate-200/70 bg-white p-6 shadow-sm sm:p-8">
                        <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E5F7F3] text-[#119C8B]">
                                <Icon>{Icons.sparkle}</Icon>
                            </div>
                            <div>
                                <h3 className="text-[16px] font-bold text-[#172B3A]">
                                    How it works
                                </h3>
                                <p className="text-[10px] text-slate-400">
                                    Three simple steps
                                </p>
                            </div>
                        </div>

                        <div className="mt-8 space-y-7">
                            {[
                                {
                                    number: '01',
                                    title: 'Upload your files',
                                    description: 'Add PDF, Word and text documents.',
                                    color: 'bg-[#E5F7F3] text-[#119C8B]'
                                },
                                {
                                    number: '02',
                                    title: 'AI processes content',
                                    description: 'Your files become searchable knowledge.',
                                    color: 'bg-[#EAF2FC] text-[#3979B9]'
                                },
                                {
                                    number: '03',
                                    title: 'Ask and discover',
                                    description: 'Get relevant answers from your files.',
                                    color: 'bg-[#F0EDFA] text-[#8064B7]'
                                }
                            ].map(step => (
                                <div key={step.number} className="flex gap-4">
                                    <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[11px] font-bold ${step.color}`}>
                                        {step.number}
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold text-[#263B4B]">
                                            {step.title}
                                        </p>
                                        <p className="mt-1.5 text-[10px] leading-5 text-slate-400">
                                            {step.description}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* RECENT DOCUMENTS */}
                <section className="mt-7 rounded-2xl border border-slate-200/70 bg-white p-6 shadow-sm sm:p-8">

                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <h3 className="text-[17px] font-bold text-[#172B3A]">
                                Recent documents
                            </h3>
                            <p className="mt-2 text-[11px] text-slate-400">
                                Access your latest uploaded files.
                            </p>
                        </div>

                        <Link
                            href="/documents"
                            className="rounded-lg bg-[#F0F7F7] px-3 py-2 text-[10px] font-semibold text-[#147F83] transition hover:bg-[#E5F7F3]"
                        >
                            VIEW ALL DOCUMENTS →
                        </Link>
                    </div>

                    {documents.length > 0 ? (
                        <div className="mt-7 overflow-x-auto">
                            <table className="w-full min-w-[650px] text-left">
                                <thead>
                                    <tr className="border-b border-slate-100 text-[10px] uppercase tracking-wider text-slate-400">
                                        <th className="pb-4 font-semibold">Document</th>
                                        <th className="pb-4 font-semibold">Type</th>
                                        <th className="pb-4 font-semibold">Size</th>
                                        <th className="pb-4 font-semibold">Uploaded</th>
                                        <th className="pb-4 font-semibold">Status</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {documents.map(document => (
                                        <tr
                                            key={document.id}
                                            className="border-b border-slate-50 transition hover:bg-slate-50/70 last:border-0"
                                        >
                                            <td className="py-4 pr-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E5F7F3] text-[#119C8B]">
                                                        <Icon size={19}>{Icons.file}</Icon>
                                                    </div>

                                                    <div className="min-w-0">
                                                        <p className="max-w-[230px] truncate text-xs font-semibold text-[#263B4B]">
                                                            {document.original_name}
                                                        </p>
                                                        <p className="mt-1 text-[10px] text-slate-400">
                                                            Document #{document.id}
                                                        </p>
                                                    </div>
                                                </div>
                                            </td>

                                            <td className="py-4 pr-4">
                                                <span className="rounded-md bg-slate-100 px-2.5 py-1.5 text-[10px] font-semibold text-slate-600">
                                                    {getFileType(document.extension)}
                                                </span>
                                            </td>

                                            <td className="py-4 pr-4 text-xs text-slate-500">
                                                {formatBytes(document.size_bytes)}
                                            </td>

                                            <td className="py-4 pr-4 text-xs text-slate-500">
                                                {formatDate(document.created_at)}
                                            </td>

                                            <td className="py-4">
                                                <span className={`inline-flex rounded-full px-3 py-1.5 text-[10px] font-semibold capitalize ${getStatusStyle(document.status)}`}>
                                                    {document.status || 'uploaded'}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <div className="py-12 text-center">
                            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F0F7F7] text-[#159E91]">
                                <Icon size={27}>{Icons.file}</Icon>
                            </div>

                            <p className="mt-4 text-xs font-semibold text-[#31495A]">
                                No documents yet
                            </p>

                            <p className="mt-2 text-[10px] text-slate-400">
                                Your uploaded documents will appear here.
                            </p>
                        </div>
                    )}
                </section>

                {/* FOOTER */}
                <footer className="flex flex-col items-center justify-between gap-2 py-8 text-[10px] text-slate-400 sm:flex-row">
                    <p>© {new Date().getFullYear()} Mindovra AI. All rights reserved.</p>
                    <p>Knowledge. Intelligence. Clarity.</p>
                </footer>

            </div>
        </AppLayout>
    );
}
