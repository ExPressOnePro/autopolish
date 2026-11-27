import { Link, usePage } from '@inertiajs/react';
import { useState } from 'react';
import Logo from '@/Components/Logo';
import { services } from '@/data/catalog';
import { site } from '@/config/site';
import { whatsappLink } from '@/utils/lead';

const links = [
    { id: 'uslugi', label: 'Услуги' },
    { id: 'ceny', label: 'Цены' },
    { id: 'raboty', label: 'Работы' },
    { id: 'studiya', label: 'Студия' },
    { id: 'kontakty', label: 'Контакты' },
];

function goTo(id) {
    if (window.location.pathname !== '/') {
        window.location.assign(`/#${id}`);
        return;
    }

    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export default function SiteChrome({ children }) {
    const [open, setOpen] = useState(false);
    const page = usePage();
    const onHome = page.url === '/' || page.url.startsWith('/?');

    const navigate = (id) => {
        setOpen(false);
        if (onHome) {
            goTo(id);
            return;
        }
        window.location.assign(`/#${id}`);
    };

    return (
        <div className="relative min-h-screen bg-[#070c12] text-[#eaf2fb] font-sans pb-24 lg:pb-0">
            <header className="sticky top-0 z-40 border-b border-[#1b3247] bg-[#070c12]/95 backdrop-blur">
                <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
                    <Link href="/" aria-label={site.name} className="shrink-0">
                        <Logo />
                    </Link>

                    <nav className="hidden items-center gap-5 lg:flex" aria-label="Основное меню">
                        {links.map((item) => (
                            <button
                                key={item.id}
                                type="button"
                                onClick={() => navigate(item.id)}
                                className="text-base text-[#d5e2ee] hover:text-white"
                            >
                                {item.label}
                            </button>
                        ))}
                        <a href={`tel:${site.phone}`} className="text-base text-white">
                            {site.phoneDisplay}
                        </a>
                        <a
                            href={whatsappLink()}
                            className="rounded-xl bg-[#1f8f4e] px-4 py-2 text-base font-semibold text-white"
                        >
                            Записаться
                        </a>
                    </nav>

                    <div className="flex items-center gap-2 lg:hidden">
                        <a
                            href={`tel:${site.phone}`}
                            aria-label={`Позвонить ${site.phoneDisplay}`}
                            className="btn-blue !px-3 !py-2 text-sm"
                        >
                            Звонок
                        </a>
                        <a
                            href={whatsappLink()}
                            className="rounded-xl bg-[#1f8f4e] px-3 py-2 text-sm font-semibold text-white"
                        >
                            WhatsApp
                        </a>
                        <button
                            type="button"
                            className="px-2 py-2 text-2xl leading-none text-white"
                            aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
                            onClick={() => setOpen((value) => !value)}
                        >
                            {open ? '×' : '☰'}
                        </button>
                    </div>
                </div>

                {open && (
                    <nav className="border-t border-[#1b3247] bg-[#0c1826] px-4 py-3 lg:hidden" aria-label="Мобильное меню">
                        {links.map((item) => (
                            <button
                                key={item.id}
                                type="button"
                                className="block w-full py-3 text-left text-lg text-white"
                                onClick={() => navigate(item.id)}
                            >
                                {item.label}
                            </button>
                        ))}
                    </nav>
                )}
            </header>

            {children}

            <footer className="border-t border-[#1b3247] bg-[#0c1826]">
                <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-3">
                    <div>
                        <Logo />
                        <p className="mt-4 text-base text-[#c5d4e4]">{site.address.full}</p>
                        <p className="mt-1 text-base text-[#c5d4e4]">{site.hours}</p>
                    </div>
                    <div>
                        <p className="text-base font-semibold text-white">Услуги</p>
                        <ul className="mt-3 space-y-2">
                            {services.map((item) => (
                                <li key={item.slug}>
                                    <Link href={`/uslugi/${item.slug}`} className="text-base text-[#c5d4e4] hover:text-white">
                                        {item.menu}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <p className="text-base font-semibold text-white">Связь</p>
                        <a href={`tel:${site.phone}`} className="mt-3 block text-base text-white">
                            {site.phoneDisplay}
                        </a>
                        <a href={whatsappLink()} className="mt-2 block text-base text-[#b7ebc9]">
                            WhatsApp
                        </a>
                        <a href={site.telegram} className="mt-2 block text-base text-[#c5d4e4]">
                            Telegram
                        </a>
                    </div>
                </div>
                <p className="px-4 pb-6 text-center text-sm text-[#9bb0c5]">
                    © {new Date().getFullYear()} {site.name}
                </p>
            </footer>

            <div className="fixed inset-x-0 bottom-0 z-50 border-t border-[#1b3247] bg-[#070c12]/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden">
                <div className="grid grid-cols-2 gap-2">
                    <a
                        href={`tel:${site.phone}`}
                        className="btn-blue py-3 text-center text-base"
                    >
                        Позвонить
                    </a>
                    <a
                        href={whatsappLink()}
                        className="rounded-xl bg-[#1f8f4e] py-3 text-center text-base font-semibold text-white"
                    >
                        WhatsApp
                    </a>
                </div>
            </div>
        </div>
    );
}
