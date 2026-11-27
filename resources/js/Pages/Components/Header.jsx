import { useEffect, useId, useRef, useState } from 'react';
import Logo from '@/Components/Logo';
import { openLeadModal } from '@/Pages/Components/LeadModal.jsx';
import { site } from '@/config/site';

const navItems = ['Услуги', 'Продажа', 'Цены', 'Галерея', 'Отзывы', 'Контакты'];

function IconPhone({ className = 'h-5 w-5' }) {
    return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
                d="M6.6 3.8c.5-.5 1.3-.6 1.9-.2l2.2 1.4c.6.4.8 1.2.5 1.8l-.9 1.8c1.4 2.4 3.3 4.3 5.7 5.7l1.8-.9c.6-.3 1.4-.1 1.8.5l1.4 2.2c.4.6.3 1.4-.2 1.9l-1.3 1.3c-.5.5-1.2.7-1.9.6-3.7-.6-7.2-2.7-9.9-5.4S3.9 9.6 3.3 5.9c-.1-.7.1-1.4.6-1.9l1.3-1.3z"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinejoin="round"
            />
        </svg>
    );
}

function IconWhatsApp({ className = 'h-5 w-5' }) {
    return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12.04 2.1A9.87 9.87 0 0 0 2.2 11.96c0 1.74.45 3.44 1.32 4.94L2 22l5.25-1.37a9.9 9.9 0 0 0 4.79 1.23h.01a9.87 9.87 0 0 0 9.85-9.87 9.84 9.84 0 0 0-9.86-9.89zm5.75 14.05c-.24.68-1.4 1.25-1.94 1.33-.5.07-1.13.1-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.26-4.79-4.18-4.93-4.38-.14-.2-1.15-1.53-1.15-2.92 0-1.39.73-2.07.99-2.35.26-.28.57-.35.76-.35h.55c.17 0 .4-.07.63.48.24.56.81 1.96.88 2.1.07.14.12.31.02.5-.1.2-.15.31-.29.48-.14.17-.3.37-.43.5-.14.14-.29.29-.12.56.17.28.74 1.22 1.59 1.98 1.1.97 2.02 1.28 2.3 1.42.29.14.45.12.62-.07.17-.2.72-.84.91-1.13.19-.28.39-.24.65-.14.26.1 1.66.78 1.94.92.29.14.48.21.55.33.07.12.07.7-.17 1.38z" />
        </svg>
    );
}

function IconMenu({ open }) {
    return (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            {open ? (
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            ) : (
                <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            )}
        </svg>
    );
}

export default function Header({ scrollToId }) {
    const [menuOpen, setMenuOpen] = useState(false);
    const menuId = useId();
    const closeBtnRef = useRef(null);
    const openBtnRef = useRef(null);

    const closeMenu = () => setMenuOpen(false);

    const goHome = (e) => {
        e.preventDefault();
        closeMenu();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const goTo = (id) => {
        closeMenu();
        // Let the drawer start closing before scroll for a smoother feel
        window.setTimeout(() => scrollToId?.(id), 40);
    };

    useEffect(() => {
        if (!menuOpen) return undefined;

        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';

        const onKey = (e) => {
            if (e.key === 'Escape') closeMenu();
        };
        window.addEventListener('keydown', onKey);
        closeBtnRef.current?.focus();

        return () => {
            document.body.style.overflow = prevOverflow;
            window.removeEventListener('keydown', onKey);
            openBtnRef.current?.focus();
        };
    }, [menuOpen]);

    return (
        <header className="sticky top-0 z-50 border-b border-[#142234] bg-[rgba(7,12,18,.95)] backdrop-blur-md">
            <div className="container mx-auto flex h-16 items-center justify-between gap-3 px-4 sm:px-5">
                <a
                    href="/"
                    onClick={goHome}
                    className="flex shrink-0 items-center"
                    aria-label={site.logoAlt}
                >
                    <Logo className="h-11 w-auto object-contain object-left sm:h-12" />
                </a>

                <nav className="hidden items-center gap-5 lg:flex" aria-label="Основное меню">
                    {navItems.map((id) => (
                        <button
                            key={id}
                            type="button"
                            onClick={() => scrollToId(id)}
                            className="text-sm text-gray-200 transition hover:text-white"
                        >
                            {id}
                        </button>
                    ))}
                    <a
                        href={`tel:${site.phone}`}
                        className="btn-blue ml-2 whitespace-nowrap !px-4 !py-2 text-sm"
                    >
                        {site.phoneDisplay}
                    </a>
                    <a
                        href={site.whatsapp}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-full bg-[#1f8f4e] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#187a42]"
                    >
                        WhatsApp
                    </a>
                    <a
                        href={site.telegram}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-full border border-[#1b3247] bg-[#0c1826] px-4 py-2 text-sm text-white transition hover:border-blue-500"
                    >
                        Telegram
                    </a>
                    <button
                        type="button"
                        onClick={openLeadModal}
                        className="btn-blue !px-4 !py-2 text-sm"
                    >
                        Отправить заявку
                    </button>
                </nav>

                {/* Mobile: call + menu — always one tap away */}
                <div className="flex items-center gap-2 lg:hidden">
                    <a
                        href={`tel:${site.phone}`}
                        className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#8eb6ff]/55 bg-[#12306e] text-white shadow-[0_6px_14px_rgba(0,0,0,0.35)]"
                        aria-label={`Позвонить ${site.phoneDisplay}`}
                    >
                        <IconPhone />
                    </a>
                    <a
                        href={site.whatsapp}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#1f8f4e] text-white shadow-[0_6px_14px_rgba(0,0,0,0.35)]"
                        aria-label="Написать в WhatsApp"
                    >
                        <IconWhatsApp />
                    </a>
                    <button
                        ref={openBtnRef}
                        type="button"
                        className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#1b3247] bg-[#0c1826] text-white"
                        onClick={() => setMenuOpen((v) => !v)}
                        aria-expanded={menuOpen}
                        aria-controls={menuId}
                        aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
                    >
                        <IconMenu open={menuOpen} />
                    </button>
                </div>
            </div>

            {/* Backdrop */}
            <div
                className={`fixed inset-0 z-40 bg-black/55 transition-opacity duration-200 lg:hidden ${
                    menuOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
                }`}
                onClick={closeMenu}
                aria-hidden="true"
            />

            {/* Drawer */}
            <div
                id={menuId}
                role="dialog"
                aria-modal="true"
                aria-label="Меню"
                className={`fixed inset-y-0 right-0 z-50 flex w-[min(100vw,22rem)] flex-col border-l border-[#1b3247] bg-[#0a121c] shadow-2xl transition-transform duration-300 ease-out lg:hidden ${
                    menuOpen ? 'translate-x-0' : 'pointer-events-none translate-x-full'
                }`}
            >
                <div className="flex h-16 items-center justify-between border-b border-[#1b3247] px-4">
                    <p className="text-sm font-semibold text-white">Меню</p>
                    <button
                        ref={closeBtnRef}
                        type="button"
                        onClick={closeMenu}
                        className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#1b3247] text-white"
                        aria-label="Закрыть меню"
                    >
                        <IconMenu open />
                    </button>
                </div>

                <nav
                    className="flex-1 overflow-y-auto overscroll-contain px-3 py-3"
                    aria-label="Мобильное меню"
                >
                    <ul className="space-y-1">
                        {navItems.map((id) => (
                            <li key={id}>
                                <button
                                    type="button"
                                    onClick={() => goTo(id)}
                                    className="flex w-full items-center justify-between rounded-xl px-4 py-3.5 text-left text-base font-medium text-[#e8f0f8] transition active:bg-[#122033] hover:bg-[#101f30]"
                                >
                                    <span>{id}</span>
                                    <span className="text-[#6f8499]" aria-hidden="true">
                                        ›
                                    </span>
                                </button>
                            </li>
                        ))}
                    </ul>

                    <div className="mt-4 rounded-2xl border border-[#1b3247] bg-[#0c1826] p-4">
                        <p className="text-xs uppercase tracking-wider text-[#8ea3b8]">Студия</p>
                        <p className="mt-1 text-sm text-white">{site.address.full}</p>
                        <p className="mt-1 text-sm text-[#9bb3c9]">{site.hours}</p>
                    </div>
                </nav>

                <div className="space-y-2 border-t border-[#1b3247] bg-[#070c12] p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
                    <button
                        type="button"
                        onClick={() => {
                            closeMenu();
                            openLeadModal();
                        }}
                        className="btn-blue w-full"
                    >
                        Отправить заявку
                    </button>
                    <div className="grid grid-cols-2 gap-2">
                        <a
                            href={`tel:${site.phone}`}
                            className="inline-flex items-center justify-center gap-2 rounded-full border border-[#8eb6ff]/55 bg-[#12306e] px-3 py-3 text-sm font-semibold text-white"
                        >
                            <IconPhone className="h-4 w-4" />
                            Звонок
                        </a>
                        <a
                            href={site.whatsapp}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1f8f4e] px-3 py-3 text-sm font-semibold text-white"
                        >
                            <IconWhatsApp className="h-4 w-4" />
                            WhatsApp
                        </a>
                    </div>
                    <a
                        href={site.telegram}
                        target="_blank"
                        rel="noreferrer"
                        className="flex w-full items-center justify-center rounded-full border border-[#1b3247] px-3 py-3 text-sm font-medium text-[#d5e2ee] transition hover:border-blue-500"
                    >
                        Telegram
                    </a>
                </div>
            </div>
        </header>
    );
}
