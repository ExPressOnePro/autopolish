import { useEffect, useRef, useState } from 'react';
import { site } from '@/config/site';

function formatRating(value) {
    const rating = Number(value);
    if (!Number.isFinite(rating) || rating <= 0) {
        return null;
    }

    return rating.toFixed(1);
}

function GoogleMark({ className = 'h-5 w-5' }) {
    return (
        <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
            <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1Z"
            />
            <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23Z"
            />
            <path
                fill="#FBBC05"
                d="M5.84 14.09A6.97 6.97 0 0 1 5.48 12c0-.72.13-1.41.36-2.09V7.07H2.18A11.96 11.96 0 0 0 1 12c0 1.94.46 3.77 1.18 5.43l3.66-3.34Z"
            />
            <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53Z"
            />
        </svg>
    );
}

function StarRow({ rating }) {
    const value = Number(rating) || 0;
    return (
        <span className="inline-flex items-center gap-0.5" aria-hidden="true">
            {[1, 2, 3, 4, 5].map((star) => {
                const filled = value >= star - 0.25;
                const half = !filled && value >= star - 0.75;
                return (
                    <svg key={star} className="h-4 w-4" viewBox="0 0 20 20" aria-hidden="true">
                        <defs>
                            {half && (
                                <linearGradient id={`half-${star}`} x1="0" x2="1">
                                    <stop offset="50%" stopColor="#FBBC04" />
                                    <stop offset="50%" stopColor="#4b5563" />
                                </linearGradient>
                            )}
                        </defs>
                        <path
                            fill={filled ? '#FBBC04' : half ? `url(#half-${star})` : '#4b5563'}
                            d="M10 1.5l2.47 5.01 5.53.8-4 3.9.94 5.5L10 14.9l-4.94 2.6.94-5.5-4-3.9 5.53-.8L10 1.5z"
                        />
                    </svg>
                );
            })}
        </span>
    );
}

export default function Hero({ image, averageRating, totalReviews, mapsUrl }) {
    const ratingLabel = formatRating(averageRating);
    const reviewCount = Number(totalReviews) || 0;
    const videoRef = useRef(null);
    const [videoSrc, setVideoSrc] = useState(null);
    const googleHref = mapsUrl || site.google?.mapsUrl;

    useEffect(() => {
        const motion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const connection = navigator.connection;
        const saveData = connection?.saveData;
        const slow = ['slow-2g', '2g'].includes(connection?.effectiveType);
        if (motion || saveData || slow) {
            return undefined;
        }
        const narrow = window.matchMedia('(max-width: 639px)').matches;
        setVideoSrc(narrow ? '/videos/hero-mobile.mp4' : '/videos/hero.mp4?v=2');
        return undefined;
    }, []);

    useEffect(() => {
        const video = videoRef.current;
        if (!videoSrc || !video) {
            return undefined;
        }
        video.load();
        video.play().catch(() => {});
        return undefined;
    }, [videoSrc]);

    return (
        <section className="relative w-full overflow-hidden sm:flex sm:min-h-[92vh] sm:items-center">
            <div className="relative aspect-video w-full bg-[#060a0f] sm:absolute sm:inset-0 sm:aspect-auto">
                <video
                    ref={videoRef}
                    className="absolute inset-0 h-full w-full object-cover object-center"
                    autoPlay={Boolean(videoSrc)}
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    poster={image || undefined}
                    width={1280}
                    height={720}
                    aria-hidden="true"
                >
                    {videoSrc && <source src={videoSrc} type="video/mp4" />}
                </video>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#060a0f] to-transparent sm:hidden" />
                <div className="absolute inset-0 hidden bg-gradient-to-r from-[#060a0ff2] via-[#060a0f99] to-transparent sm:block sm:w-[58%] sm:max-w-3xl" />
            </div>

            <div className="relative w-full container mx-auto max-w-6xl px-4 pb-10 pt-8 sm:px-6 sm:py-16">
                <div className="max-w-lg sm:max-w-xl">
                    <p className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                        {site.name}
                    </p>
                    <p className="mt-1 text-sm text-[#9bb3c9]">{site.address.city}</p>

                    <p className="mt-5 text-sm uppercase tracking-[0.16em] text-blue-300/90">
                        Добро пожаловать
                    </p>

                    <h1 className="mt-2 text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-[1.1] text-balance">
                        Полировка авто в Кишинёве
                    </h1>

                    <p className="mt-4 max-w-md text-base sm:text-lg leading-relaxed text-[#d7e3ef]">
                        Керамика, бронеплёнка и подготовка к продаже. Сумму называем до начала работ.
                    </p>

                    <div className="mt-7 w-full max-w-md space-y-3">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <button
                                type="button"
                                onClick={() =>
                                    document.getElementById('Цены')?.scrollIntoView({ behavior: 'smooth' })
                                }
                                className="btn-blue w-full"
                            >
                                Смотреть пакеты
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    if (typeof window !== 'undefined') {
                                        window.dispatchEvent(new CustomEvent('open-lead-modal'));
                                    }
                                }}
                                className="w-full rounded-full border border-white/30 px-6 py-3 text-base font-semibold text-white transition hover:border-white/55 hover:bg-white/5"
                            >
                                Отправить заявку
                            </button>
                        </div>

                        <a
                            href={googleHref}
                            target="_blank"
                            rel="noreferrer"
                            className="flex w-full items-center justify-center gap-3 rounded-full border border-white/20 bg-black/40 px-4 py-3 transition hover:border-white/35 hover:bg-black/50"
                            aria-label={
                                ratingLabel
                                    ? `Google: оценка ${ratingLabel} из 5, отзывов ${reviewCount}`
                                    : 'Отзывы в Google'
                            }
                        >
                            <GoogleMark className="h-6 w-6 shrink-0" />
                            <span className="flex min-w-0 items-center gap-3">
                                <StarRow rating={ratingLabel || 5} />
                                <span className="text-base font-semibold text-white">
                                    {ratingLabel || '—'}
                                </span>
                                <span className="text-sm text-[#b7c8d8]">
                                    {reviewCount > 0
                                        ? `${reviewCount} отзывов Google`
                                        : 'Отзывы Google'}
                                </span>
                            </span>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
