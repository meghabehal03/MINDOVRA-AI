
import { useMemo, useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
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
        chat: <><path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8z" /></>,
        plus: <><path d="M12 5v14M5 12h14" /></>,
        search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
        arrow: <><path d="M5 12h14M13 6l6 6-6 6" /></>,
        clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
        message: <><path d="M21 15a4 4 0 0 1-4 4H7l-4 2V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z" /></>,
        sparkle: <><path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3z" /><path d="m19 14 1.2 2.8L23 18l-2.8 1.2L19 22l-1.2-2.8L15 18l2.8-1.2L19 14z" /></>,
    };

    return <svg {...common}>{paths[name] || paths.chat}</svg>;
};

export default function Index({ conversations }) {
    const [search, setSearch] = useState('');

    const startNewChat = () => {
        router.post(route('chat.store'));
    };

    const filteredConversations = useMemo(() => {
        const items = conversations?.data || [];
        const query = search.trim().toLowerCase();

        if (!query) return items;

        return items.filter((conversation) =>
            (conversation.title || '').toLowerCase().includes(query)
        );
    }, [conversations, search]);

    const totalConversations = conversations?.total ?? conversations?.data?.length ?? 0;

    return (
        <AppLayout
            title="AI Assistant"
            subtitle="Your document conversations"
            active="assistant"
        >
            <Head title="AI Assistant" />

            <div className="min-h-full bg-[#F5F8FA] px-5 py-7 sm:px-8 lg:px-10">
                <div className="mx-auto max-w-7xl space-y-7">

                    {/* Page heading */}
                    <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <div className="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#147F83]">
                                <span className="h-1.5 w-1.5 rounded-full bg-[#16B8A6]" />
                                Workspace / AI Assistant
                            </div>

                            <h1 className="text-2xl font-bold tracking-tight text-[#172B3A] sm:text-3xl">
                                Your conversations
                            </h1>

                            <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500">
                                Pick up where you left off or start a new conversation
                                with your AI document assistant.
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={startNewChat}
                            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#147F83] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#116B70] hover:shadow-md focus:outline-none focus:ring-4 focus:ring-teal-100"
                        >
                            <Icon name="plus" size={18} />
                            New conversation
                        </button>
                    </div>

                    {/* Overview cards */}
                    <div className="grid gap-4 sm:grid-cols-2">
                        <div className="flex items-center gap-4 rounded-2xl border border-[#E5ECEF] bg-white p-5 shadow-[0_2px_10px_rgba(16,28,44,0.03)]">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E8F7F5] text-[#147F83]">
                                <Icon name="chat" size={22} />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-slate-500">Total conversations</p>
                                <p className="mt-1 text-2xl font-bold text-[#172B3A]">
                                    {totalConversations}
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4 rounded-2xl border border-[#E5ECEF] bg-white p-5 shadow-[0_2px_10px_rgba(16,28,44,0.03)]">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EEF2FA] text-[#344C70]">
                                <Icon name="sparkle" size={22} />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-slate-500">AI workspace</p>
                                <p className="mt-1 text-base font-bold text-[#172B3A]">
                                    Ready to assist
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Conversation section */}
                    <section className="overflow-hidden rounded-2xl border border-[#E5ECEF] bg-white shadow-[0_2px_12px_rgba(16,28,44,0.035)]">
                        <div className="flex flex-col gap-4 border-b border-[#EDF1F3] px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                            <div>
                                <h2 className="text-base font-bold text-[#172B3A]">
                                    Chat history
                                </h2>
                                <p className="mt-1 text-xs text-slate-500">
                                    Your previous AI conversations
                                </p>
                            </div>

                            <div className="relative w-full sm:max-w-xs">
                                <Icon
                                    name="search"
                                    size={17}
                                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                                />
                                <input
                                    type="search"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    placeholder="Search conversations..."
                                    className="w-full rounded-xl border border-[#E3EAED] bg-[#F9FBFC] py-2.5 pl-10 pr-4 text-sm text-[#172B3A] outline-none transition placeholder:text-slate-400 focus:border-[#16B8A6] focus:bg-white focus:ring-2 focus:ring-[#16B8A6]/10"
                                />
                            </div>
                        </div>

                        {filteredConversations.length > 0 ? (
                            <div className="divide-y divide-[#EDF1F3]">
                                {filteredConversations.map((conversation) => (
                                    <Link
                                        key={conversation.id}
                                        href={route('chat.show', conversation.id)}
                                        className="group flex items-center gap-4 px-5 py-5 transition hover:bg-[#F8FBFB] sm:px-6"
                                    >
                                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E8F7F5] text-[#147F83] transition group-hover:bg-[#D9F2EE]">
                                            <Icon name="chat" size={20} />
                                        </div>

                                        <div className="min-w-0 flex-1">
                                            <h3 className="truncate text-sm font-semibold text-[#172B3A] transition group-hover:text-[#147F83]">
                                                {conversation.title || 'New Conversation'}
                                            </h3>

                                            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
                                                <span className="inline-flex items-center gap-1.5">
                                                    <Icon name="message" size={13} />
                                                    {conversation.messages_count || 0} messages
                                                </span>

                                                <span className="inline-flex items-center gap-1.5">
                                                    <Icon name="clock" size={13} />
                                                    {conversation.updated_at
                                                        ? new Date(conversation.updated_at).toLocaleDateString()
                                                        : 'Recently created'}
                                                </span>
                                            </div>
                                        </div>

                                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-slate-400 transition group-hover:bg-[#E8F7F5] group-hover:text-[#147F83]">
                                            <Icon name="arrow" size={18} />
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        ) : (
                            <div className="px-6 py-16 text-center">
                                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E8F7F5] text-[#147F83]">
                                    <Icon name={search ? 'search' : 'sparkle'} size={29} />
                                </div>

                                <h3 className="mt-5 text-lg font-bold text-[#172B3A]">
                                    {search ? 'No matching conversations' : 'No conversations yet'}
                                </h3>

                                <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500">
                                    {search
                                        ? 'Try another search term to find your conversation.'
                                        : 'Start your first conversation and let MINDOVRA AI help you explore your documents.'}
                                </p>

                                {!search && (
                                    <button
                                        type="button"
                                        onClick={startNewChat}
                                        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#147F83] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#116B70]"
                                    >
                                        <Icon name="plus" size={17} />
                                        Start a conversation
                                    </button>
                                )}
                            </div>
                        )}
                    </section>

                    {/* Pagination */}
                    {conversations?.links && conversations.links.length > 3 && (
                        <div className="flex flex-wrap items-center justify-center gap-2">
                            {conversations.links.map((link, index) => (
                                <button
                                    key={index}
                                    type="button"
                                    disabled={!link.url}
                                    onClick={() => link.url && router.visit(link.url)}
                                    className={`min-w-9 rounded-lg border px-3 py-2 text-xs font-semibold transition ${
                                        link.active
                                            ? 'border-[#147F83] bg-[#147F83] text-white'
                                            : 'border-[#E3EAED] bg-white text-slate-600 hover:border-[#16B8A6] hover:text-[#147F83]'
                                    } ${!link.url ? 'cursor-not-allowed opacity-40' : ''}`}
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                />
                            ))}
                        </div>
                    )}

                </div>
            </div>
        </AppLayout>
    );
}
