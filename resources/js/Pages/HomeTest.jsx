import React, { lazy, Suspense } from 'react';
import BeforeAfter from '@/Pages/Components/BeforeAfter.jsx';
import Hero from '@/Pages/Components/Hero.jsx';
import SaleReady360 from '@/Pages/Components/SaleReady360.jsx';
import ServiceCardsDetailed from '@/Pages/Components/ServiceCardsDetailed.jsx';
import Header from '@/Pages/Components/Header.jsx';
import Reviews from '@/Pages/Components/Reviews.jsx';
import LeadModal, { openLeadModal } from '@/Pages/Components/LeadModal.jsx';
import SeoHead from '@/Components/SeoHead.jsx';
import Logo from '@/Components/Logo.jsx';
import { site } from '@/config/site';
import { normalizeImagePath } from '@/utils/imagePath';

const Gallery = lazy(() => import('@/Pages/Components/Gallery'));
const Pricing = lazy(() => import('@/Pages/Components/Pricing'));
const Contact = lazy(() => import('@/Pages/Components/Contact'));

function SectionFallback({ label }) {
    return (
        <div className="container mx-auto max-w-6xl px-4 py-14">
            <div className="h-48 rounded-2xl bg-gradient-to-br from-[#0c1826] to-[#101a28] animate-pulse flex items-center justify-center text-gray-500 text-sm">
                {label}
            </div>
        </div>
    );
}

export default function HomeTest({
    image,
    before,
    after,
    averageRating,
    totalReviews,
    reviews = [],
    reviewsUrl,
    writeUrl,
    mapsUrl,
    siteUrl,
}) {
    const heroImage = normalizeImagePath(image);
    const beforeImage = normalizeImagePath(before);
    const afterImage = normalizeImagePath(after);

    const scrollToId = (id) => {
        const tryScroll = () => {
            const el = document.getElementById(id);
            if (el) {
                el.scrollIntoView({ behavior: 'smooth' });
            } else {
                setTimeout(tryScroll, 50);
            }
        };
        tryScroll();
    };

    return (
        <div className="relative text-[#eaf2fb] font-sans min-h-screen overflow-x-hidden scroll-smooth">
            <SeoHead url={siteUrl} />

            <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-b from-[#05080c] to-[#0b1220]" />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-polish-shine" />
            </div>

            <Header scrollToId={scrollToId} />

            <LeadModal />

            <button
                type="button"
                onClick={openLeadModal}
                className="fixed bottom-4 right-4 z-50 mb-[env(safe-area-inset-bottom)] rounded-full bg-gradient-to-r from-green-500 to-emerald-500 px-4 py-2.5 text-sm text-white shadow-lg transition hover:scale-105 sm:bottom-6 sm:right-6 sm:px-6 sm:py-3 sm:text-base"
            >
                Отправить заявку
            </button>

            <Hero
                image={heroImage}
                averageRating={averageRating}
                totalReviews={totalReviews}
                mapsUrl={mapsUrl}
            />

            <div id="Услуги" className="container mx-auto">
                <ServiceCardsDetailed />
            </div>

            <BeforeAfter before={beforeImage} after={afterImage} />

            <SaleReady360 scrollToId={scrollToId} />

            <section id="Галерея" className="container mx-auto py-10 sm:py-14 max-w-6xl">
                <Suspense fallback={<SectionFallback label="Загрузка галереи..." />}>
                    <Gallery />
                </Suspense>
            </section>

            <section id="Отзывы" className="container mx-auto py-10 sm:py-14 max-w-6xl">
                <Reviews
                    initialReviews={reviews}
                    averageRating={averageRating}
                    totalReviews={totalReviews}
                    reviewsUrl={reviewsUrl}
                    writeUrl={writeUrl}
                />
            </section>

            <section id="Цены" className="container mx-auto py-10 sm:py-14 max-w-6xl">
                <Suspense fallback={<SectionFallback label="Загрузка цен..." />}>
                    <Pricing scrollToId={scrollToId} />
                </Suspense>
            </section>

            <section id="Контакты" className="container mx-auto py-10 sm:py-14 max-w-6xl">
                <Suspense fallback={<SectionFallback label="Загрузка контактов..." />}>
                    <Contact />
                </Suspense>
            </section>

            <footer className="bg-[#0c1826] py-8 text-center text-[#9bb3c9] text-sm sm:text-base">
                <div className="flex justify-center mb-4">
                    <Logo className="h-12 w-auto object-contain opacity-90" />
                </div>
                <p>© 2026 {site.name} · {site.address.city} · {site.phone}</p>
            </footer>
        </div>
    );
}
