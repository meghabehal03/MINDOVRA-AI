
import { useEffect, useRef } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';

const Icon = ({ name, size = 20, className = '' }) => {
    const common = {
        width: size,
        height: size,
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.7,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        className,
    };

    const paths = {
        sparkle: (
            <>
                <path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3z" />
                <path d="m19 14 1.2 2.8L23 18l-2.8 1.2L19 22l-1.2-2.8L15 18l2.8-1.2L19 14z" />
            </>
        ),
        send: (
            <>
                <path d="m22 2-7 20-4-9-9-4 20-7z" />
                <path d="M22 2 11 13" />
            </>
        ),
        message: (
            <path d="M21 15a4 4 0 0 1-4 4H7l-4 2V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z" />
        ),
        file: (
            <>
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <path d="M14 2v6h6M8 13h8M8 17h8" />
            </>
        ),
        arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
        back: <path d="m15 18-6-6 6-6" />,
        clock: (
            <>
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
            </>
        ),
        bot: (
            <>
                <rect x="3" y="7" width="18" height="14" rx="3" />
                <path d="M12 3v4M8 13h.01M16 13h.01M9 17h6" />
            </>
        ),
        chevron: <path d="m9 18 6-6-6-6" />,
    };

    return <svg {...common}>{paths[name] || paths.sparkle}</svg>;
};

const suggestions = [
    'What is this document about?',
    'Summarize the key points.',
    'What are the important dates and figures?',
];


// Supports both old flat sources and new grouped sources.
const normalizeSources = (sources = []) => {
    if (!Array.isArray(sources)) return [];

    if (sources.some((source) => Array.isArray(source.chunks))) {
        return sources;
    }

    const grouped = new Map();

    sources.forEach((source) => {
        const id = source.document_id ?? source.document_name;

        if (!grouped.has(id)) {
            grouped.set(id, {
                document_id: source.document_id,
                document_name: source.document_name || 'Document',
                chunks: [],
            });
        }

        grouped.get(id).chunks.push({
            chunk_index: source.chunk_index,
            similarity_score: source.similarity_score,
            content: source.content,
        });
    });

    return Array.from(grouped.values());
};


function SourceCards({ sources }) {
    const groupedSources = normalizeSources(sources);

    if (!groupedSources.length) return null;

    return (
        <div className="mt-5 overflow-hidden rounded-2xl border border-[#DDEBE9] bg-white text-left shadow-sm">

            {/* Sources Header */}
            <div className="flex items-center justify-between gap-3 border-b border-[#EAF0F0] bg-[#F7FBFA] px-4 py-3">
                <div className="flex items-center gap-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E2F4F0] text-[#147F83]">
                        <Icon name="file" size={18} />
                    </div>

                    <div>
                        <p className="text-xs font-bold text-[#172B3A]">
                            Sources used
                        </p>
                        <p className="text-[10px] text-slate-500">
                            Information retrieved from your documents
                        </p>
                    </div>
                </div>

                <span className="rounded-full bg-[#E5F5F1] px-3 py-1.5 text-[10px] font-bold text-[#147F83]">
                    {groupedSources.length} {groupedSources.length === 1 ? 'Document' : 'Documents'}
                </span>
            </div>

            {/* Individual Document Cards */}
            <div className="space-y-3 p-3 sm:p-4">
                {groupedSources.map((source, index) => (
                    <details
                        key={source.document_id || index}
                        className="group overflow-hidden rounded-xl border border-[#E6ECEF] bg-white transition hover:border-[#B8DDD6]"
                    >
                        <summary className="flex cursor-pointer list-none items-center gap-3 p-3.5">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF1F0] text-[#D45B5B]">
                                <Icon name="file" size={21} />
                            </div>

                            <div className="min-w-0 flex-1">
                                <p className="truncate text-xs font-bold text-[#263B4A]">
                                    {source.document_name || 'Document'}
                                </p>

                                <p className="mt-1 text-[10px] text-slate-500">
                                    {source.chunks?.length || 0} relevant sections
                                </p>
                            </div>

                            <div className="flex shrink-0 items-center gap-2">
                                <span className="rounded-full bg-[#EAF8F5] px-2.5 py-1.5 text-[10px] font-semibold text-[#147F83]">
                                    Source {index + 1}
                                </span>

                                <span className="text-slate-400 transition group-open:rotate-90">
                                    <Icon name="chevron" size={17} />
                                </span>
                            </div>
                        </summary>

                        <div className="space-y-3 border-t border-[#EDF1F3] bg-[#FAFCFC] p-3">
                            {source.chunks?.map((chunk, chunkIndex) => (
                                <div
                                    key={`${chunk.chunk_index ?? chunkIndex}`}
                                    className="rounded-xl border border-[#E8EEF0] bg-white p-3 sm:p-4"
                                >
                                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                                        <span className="rounded-md bg-slate-100 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                                            Section {chunk.chunk_index ?? chunkIndex}
                                        </span>

                                        {chunk.similarity_score !== undefined && (
                                            <span className="text-[10px] font-semibold text-[#147F83]">
                                                {(Number(chunk.similarity_score) * 100).toFixed(1)}% relevance
                                            </span>
                                        )}
                                    </div>

                                    <p className="whitespace-pre-wrap break-words text-xs leading-6 text-slate-600">
                                        {chunk.content}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </details>
                ))}
            </div>
        </div>
    );
}


export default function Show({ conversation }) {
    const messages = conversation.messages || [];
    const bottomRef = useRef(null);

    const {
        data,
        setData,
        post,
        processing,
        errors,
        reset,
    } = useForm({
        content: '',
    });

    useEffect(() => {
        bottomRef.current?.scrollIntoView({
            behavior: 'smooth',
        });
    }, [messages.length, processing]);

    const submitMessage = (e) => {
        e.preventDefault();

        if (!data.content.trim() || processing) return;

        post(route('chat.messages.store', conversation.id), {
            preserveScroll: true,
            onSuccess: () => reset('content'),
        });
    };

    const chooseSuggestion = (prompt) => {
        setData('content', prompt);
    };

    return (
        <AppLayout
            title="AI Assistant"
            subtitle={conversation.title || 'New Conversation'}
            active="assistant"
        >
            <Head title={`${conversation.title || 'AI Chat'} | MINDOVRA AI`} />

            <div className="flex min-h-[calc(100vh-150px)] flex-col bg-[#F5F8FA] px-4 py-5 sm:px-7 lg:px-10">
                <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col">

                    {/* Chat Header */}
                    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex min-w-0 items-center gap-3">
                            <Link
                                href={route('chat.index')}
                                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E3EAED] bg-white text-slate-500 transition hover:border-[#16B8A6] hover:text-[#147F83]"
                            >
                                <Icon name="back" size={19} />
                            </Link>

                            <div className="min-w-0">
                                <h1 className="truncate text-base font-bold text-[#172B3A]">
                                    {conversation.title || 'New Conversation'}
                                </h1>

                                <p className="mt-1 text-xs text-slate-500">
                                    Chat with your documents
                                </p>
                            </div>
                        </div>

                        <div className="inline-flex items-center gap-2 rounded-full border border-[#CDECE6] bg-[#EAF8F5] px-3 py-2 text-xs font-semibold text-[#147F83]">
                            <span className="h-2 w-2 rounded-full bg-[#16B8A6]" />
                            AI Assistant
                        </div>
                    </div>


                    {/* Messages Container */}
                    <div className="flex-1 rounded-2xl border border-[#E5ECEF] bg-white shadow-[0_2px_12px_rgba(16,28,44,0.035)]">
                        <div className="space-y-7 p-4 sm:p-7">

                            {messages.length === 0 ? (

                                /* Welcome Screen */
                                <div className="flex min-h-[440px] flex-col items-center justify-center py-10 text-center">

                                    <div className="relative flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-[#E8F7F5] to-[#D5F0EA] text-[#147F83] shadow-sm">
                                        <Icon name="sparkle" size={35} />
                                        <span className="absolute -right-1 -top-1 h-4 w-4 rounded-full border-2 border-white bg-[#16B8A6]" />
                                    </div>

                                    <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-[#147F83]">
                                        MINDOVRA AI
                                    </p>

                                    <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#172B3A]">
                                        What would you like to know?
                                    </h2>

                                    <p className="mt-3 max-w-md text-sm leading-7 text-slate-500">
                                        Ask questions about your uploaded documents.
                                        Get clear answers supported by relevant document sources.
                                    </p>

                                    <div className="mt-9 w-full max-w-xl text-left">
                                        <p className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-400">
                                            Try asking
                                        </p>

                                        <div className="grid gap-3 sm:grid-cols-3">
                                            {suggestions.map((prompt, index) => (
                                                <button
                                                    key={prompt}
                                                    type="button"
                                                    onClick={() => chooseSuggestion(prompt)}
                                                    className="group rounded-xl border border-[#E5ECEF] bg-[#FAFCFC] p-4 text-left transition hover:-translate-y-0.5 hover:border-[#16B8A6] hover:bg-[#F0FAF8] hover:shadow-sm"
                                                >
                                                    <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-[#E8F7F5] text-[#147F83]">
                                                        <Icon
                                                            name={index === 0 ? 'file' : index === 1 ? 'message' : 'clock'}
                                                            size={16}
                                                        />
                                                    </div>

                                                    <p className="text-xs font-semibold leading-5 text-[#344B5B] transition group-hover:text-[#147F83]">
                                                        {prompt}
                                                    </p>
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                            ) : (

                                /* Conversation Messages */
                                messages.map((message) => (
                                    <div
                                        key={message.id}
                                        className={`flex gap-3 sm:gap-4 ${
                                            message.role === 'user'
                                                ? 'flex-row-reverse'
                                                : 'flex-row'
                                        }`}
                                    >
                                        <div
                                            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                                                message.role === 'user'
                                                    ? 'bg-[#163A4A] text-white'
                                                    : 'bg-[#E8F7F5] text-[#147F83]'
                                            }`}
                                        >
                                            {message.role === 'user'
                                                ? <span className="text-[10px] font-bold">YOU</span>
                                                : <Icon name="sparkle" size={20} />}
                                        </div>

                                        <div
                                            className={`min-w-0 max-w-[88%] sm:max-w-[80%] ${
                                                message.role === 'user' ? 'text-right' : 'flex-1'
                                            }`}
                                        >
                                            <div
                                                className={`mb-2 text-xs font-bold ${
                                                    message.role === 'user'
                                                        ? 'text-slate-500'
                                                        : 'text-[#147F83]'
                                                }`}
                                            >
                                                {message.role === 'user' ? 'You' : 'MINDOVRA AI'}
                                            </div>

                                            <div
                                                className={`rounded-2xl px-4 py-3.5 text-left text-sm leading-7 ${
                                                    message.role === 'user'
                                                        ? 'rounded-tr-sm bg-[#163A4A] text-white'
                                                        : 'rounded-tl-sm border border-[#E8EEF0] bg-[#F8FAFB] text-[#263B4A]'
                                                }`}
                                            >
                                                <p className="whitespace-pre-wrap break-words">
                                                    {message.content}
                                                </p>
                                            </div>

                                            {/* Document-wise Sources */}
                                            {message.role === 'assistant' && (
                                                <SourceCards sources={message.sources} />
                                            )}

                                            <p className={`mt-2 text-[10px] text-slate-400 ${
                                                message.role === 'user' ? 'text-right' : ''
                                            }`}>
                                                {message.created_at
                                                    ? new Date(message.created_at).toLocaleTimeString([], {
                                                        hour: '2-digit',
                                                        minute: '2-digit',
                                                    })
                                                    : ''}
                                            </p>
                                        </div>
                                    </div>
                                ))
                            )}


                            {/* AI Processing Indicator */}
                            {processing && (
                                <div className="flex items-start gap-3">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E8F7F5] text-[#147F83]">
                                        <Icon name="sparkle" size={20} />
                                    </div>

                                    <div>
                                        <p className="mb-2 text-xs font-bold text-[#147F83]">
                                            MINDOVRA AI
                                        </p>

                                        <div className="rounded-2xl rounded-tl-sm border border-[#E8EEF0] bg-[#F8FAFB] px-4 py-3 text-sm text-slate-500">
                                            Analyzing your documents...
                                        </div>
                                    </div>
                                </div>
                            )}

                            <div ref={bottomRef} />
                        </div>
                    </div>


                    {/* Message Composer */}
                    <div className="mt-4 rounded-2xl border border-[#E5ECEF] bg-white p-3 shadow-[0_2px_12px_rgba(16,28,44,0.035)] sm:p-4">
                        <form onSubmit={submitMessage}>
                            <textarea
                                value={data.content}
                                onChange={(e) => setData('content', e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' && !e.shiftKey) {
                                        e.preventDefault();
                                        e.currentTarget.form.requestSubmit();
                                    }
                                }}
                                rows={2}
                                maxLength={10000}
                                placeholder="Ask anything about your documents..."
                                className="w-full resize-none border-0 bg-transparent px-2 py-2 text-sm leading-6 text-[#172B3A] outline-none placeholder:text-slate-400 focus:ring-0"
                            />

                            {errors.content && (
                                <p className="px-2 pb-2 text-xs text-red-500">
                                    {errors.content}
                                </p>
                            )}

                            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#EDF1F3] pt-3">
                                <p className="px-2 text-[11px] text-slate-400">
                                    Enter to send · Shift + Enter for new line
                                </p>

                                <button
                                    type="submit"
                                    disabled={!data.content.trim() || processing}
                                    className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#147F83] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#116B70] hover:shadow-md disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    {processing ? 'Thinking...' : 'Send message'}
                                    <Icon name="send" size={16} />
                                </button>
                            </div>
                        </form>
                    </div>

                    <p className="mt-3 text-center text-[11px] text-slate-400">
                        AI-generated responses may occasionally be inaccurate.
                        Verify important information with your original documents.
                    </p>

                </div>
            </div>
        </AppLayout>
    );
}
