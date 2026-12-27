
import { Link, Head, usePage } from '@inertiajs/react';
import { useState } from 'react';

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
    dashboard: <><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></>,
    file: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/></>,
    chat: <><path d="M21 11.5a8.5 8.5 0 0 1-12.3 7.6L3 21l1.9-5.7A8.5 8.5 0 1 1 21 11.5z"/><path d="M8 11h8M8 15h5"/></>,
    settings: <><circle cx="12" cy="12" r="3"/><path d="m19.4 15 .1.1 1.4 1.1-1.5 2.6-1.7-.7a8 8 0 0 1-1.7 1l-.3 1.9h-3l-.3-1.9a8 8 0 0 1-1.7-1l-1.7.7-1.5-2.6L7 15a8 8 0 0 1 0-2l-1.5-1.1L7 9.3l1.7.7a8 8 0 0 1 1.7-1l.3-1.9h3l.3 1.9a8 8 0 0 1 1.7 1l1.7-.7 1.5 2.6-1.5 1.1a8 8 0 0 1 0 2z"/></>,
    upload: <><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5M12 3v12"/></>,
    sparkle: <><path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3z"/><path d="m19 14 1.2 2.8L23 18l-2.8 1.2L19 22l-1.2-2.8L15 18l2.8-1.2L19 14z"/></>,
    logout: <><path d="M10 17l5-5-5-5M15 12H3"/><path d="M12 3h7a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-7"/></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/></>,
};

export default function AppLayout({
    children,
    title = 'Overview',
    subtitle = 'Your intelligent workspace',
    active = 'overview',
}) {
    const { auth } = usePage().props;
    const [mobileMenu, setMobileMenu] = useState(false);

    const userName = auth?.user?.name || 'User';
    const userEmail = auth?.user?.email || '';
    const initial = userName.charAt(0).toUpperCase();

   const navigation = [
    {
        label: 'Overview',
        icon: 'dashboard',
        href: '/dashboard',
        key: 'overview',
    },
    {
        label: 'My Documents',
        icon: 'file',
        href: '/documents',
        key: 'documents',
    },
    {
        label: 'AI Assistant',
        icon: 'chat',
        href: '/chat',
        key: 'assistant',
        badge: 'AI',
    },
];

    return (
        <>
            <Head title={`${title} | Mindovra AI`} />

            <div className="min-h-screen bg-[#F5F8FA] text-[#172B3A]">

                {mobileMenu && (
                    <div
                        onClick={() => setMobileMenu(false)}
                        className="fixed inset-0 z-40 bg-slate-950/50 lg:hidden"
                    />
                )}

                {/* SIDEBAR */}
                <aside className={`fixed inset-y-0 left-0 z-50 flex w-[260px] flex-col bg-[#101C2C] text-white transition-transform duration-300 lg:translate-x-0 ${mobileMenu ? 'translate-x-0' : '-translate-x-full'}`}>

                    <div className="flex h-[86px] items-center gap-3 border-b border-white/[0.08] px-7">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#20D6C0] to-[#078F91] shadow-lg shadow-teal-950/40">
                            <Icon size={25}>
                                <path d="M4 17V7l8-4 8 4v10l-8 4-8-4z"/>
                                <path d="m4 7 8 4 8-4M12 11v10"/>
                            </Icon>
                        </div>
                        <div>
                            <h1 className="text-[19px] font-bold tracking-tight">
                                MINDOVRA<span className="text-[#26CFBA]"> AI</span>
                            </h1>
                            <p className="mt-0.5 text-[9px] tracking-[2.5px] text-slate-400">
                                INTELLIGENT WORKSPACE
                            </p>
                        </div>
                    </div>

                    {/* NAVIGATION */}
                    <div className="px-5 pt-9">
                        <p className="mb-4 px-3 text-[10px] font-bold uppercase tracking-[2px] text-slate-500">
                            WORKSPACE
                        </p>

                        <nav className="space-y-2">
                            {navigation.map(item => (
                                <Link
                                    key={item.key}
                                    href={item.href}
                                    onClick={() => setMobileMenu(false)}
                                    className={`flex items-center gap-3 rounded-xl px-4 py-3.5 text-[13px] font-medium transition-all ${
                                        active === item.key
                                            ? 'bg-[#147F83] text-white shadow-lg shadow-teal-950/30'
                                            : item.disabled
                                                ? 'cursor-not-allowed text-slate-500'
                                                : 'text-slate-400 hover:bg-white/[0.06] hover:text-white'
                                    }`}
                                >
                                    <Icon>{Icons[item.icon]}</Icon>
                                    {item.label}

                                    {item.badge && (
                                        <span className="ml-auto rounded-md bg-[#20BFAE]/15 px-2 py-1 text-[9px] font-bold text-[#55E0CE]">
                                            {item.badge}
                                        </span>
                                    )}
                                </Link>
                            ))}
                        </nav>
                    </div>

                    {/* SETTINGS */}
                    <div className="mt-9 px-5">
                        <p className="mb-4 px-3 text-[10px] font-bold uppercase tracking-[2px] text-slate-500">
                            PREFERENCES
                        </p>

                        <Link
                            href={route('profile.edit')}
                            className="flex items-center gap-3 rounded-xl px-4 py-3 text-[13px] text-slate-400 transition hover:bg-white/[0.06] hover:text-white"
                        >
                            <Icon>{Icons.settings}</Icon>
                            Settings
                        </Link>
                    </div>

                    {/* BOTTOM SIDEBAR */}
                    <div className="mt-auto p-5">
                        <div className="overflow-hidden rounded-2xl border border-[#20BFAE]/20 bg-gradient-to-br from-[#163A4A] to-[#102B3C] p-4">
                            <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-[#20BFAE]/15 text-[#4CE0CF]">
                                <Icon>{Icons.sparkle}</Icon>
                            </div>

                            <p className="text-sm font-semibold text-white">
                                Think smarter with AI
                            </p>

                            <p className="mt-2 text-[11px] leading-5 text-slate-400">
                                Turn your documents into searchable knowledge.
                            </p>
                        </div>

                        <div className="mt-5 flex items-center gap-3 border-t border-white/[0.08] pt-5">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#20BFAE] font-bold text-[#102B3C]">
                                {initial}
                            </div>

                            <div className="min-w-0 flex-1">
                                <p className="truncate text-xs font-semibold text-white">
                                    {userName}
                                </p>
                                <p className="truncate text-[10px] text-slate-500">
                                    {userEmail}
                                </p>
                            </div>

                            <Link
                                href={route('logout')}
                                method="post"
                                as="button"
                                title="Logout"
                                className="text-slate-400 transition hover:text-[#4CE0CF]"
                            >
                                <Icon>{Icons.logout}</Icon>
                            </Link>
                        </div>
                    </div>
                </aside>

                {/* MAIN */}
                <main className="min-h-screen lg:ml-[260px]">

                    {/* TOPBAR */}
                    <header className="sticky top-0 z-30 flex h-[82px] items-center justify-between border-b border-slate-200/80 bg-white/90 px-5 backdrop-blur-xl sm:px-8 lg:px-10">

                        <div className="flex items-center gap-4">
                            <button
                                onClick={() => setMobileMenu(!mobileMenu)}
                                className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
                            >
                                <Icon>
                                    <path d="M4 6h16M4 12h16M4 18h16"/>
                                </Icon>
                            </button>

                            <div>
                                <p className="text-sm font-semibold text-[#172B3A]">
                                    {title}
                                </p>
                                <p className="mt-1 text-[11px] text-slate-400">
                                    {subtitle}
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <div className="hidden items-center gap-2 rounded-full border border-[#D9F3EE] bg-[#EFFBF8] px-3 py-2 sm:flex">
                                <span className="h-2 w-2 rounded-full bg-[#14B89D]"/>
                                <span className="text-[11px] font-medium text-[#138A79]">
                                    Workspace Active
                                </span>
                            </div>

                            <button className="relative rounded-xl p-2.5 text-slate-500 transition hover:bg-slate-100">
                                <Icon>{Icons.bell}</Icon>
                                <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#19B9A5]"/>
                            </button>

                            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#DDF7F2] text-sm font-bold text-[#087F78]">
                                {initial}
                            </div>
                        </div>
                    </header>

                    {/* PAGE CONTENT */}
                    {children}

                </main>
            </div>
        </>
    );
}
