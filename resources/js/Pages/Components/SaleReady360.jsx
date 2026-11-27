import { useEffect, useRef, useState } from 'react';
import OptimizedImage from '@/Components/OptimizedImage';

const zones = [
    {
        title: 'Кузов и ЛКП',
        desc: 'Полировка, удаление царапин и восстановление глубокого блеска',
        image: '/images/portfolio/d03-hood-after.jpg',
        alt: 'Глубокий блеск лака после полировки, отражение неба на капоте',
    },
    {
        title: 'Салон 360°',
        desc: 'Химчистка, кожа, пластик, потолок — без пятен и запахов',
        image: '/images/sale-ready/interior.jpg',
        alt: 'Чистый салон: кожаные сиденья, пластик и потолок без пятен',
    },
    {
        title: 'Стёкла и фары',
        desc: 'Кристальная прозрачность и яркий свет фар',
        image: '/images/portfolio/d07-headlight-after.jpg',
        alt: 'Прозрачная фара после полировки оптики',
    },
    {
        title: 'Диски и шины',
        desc: 'Чернение резины, очистка дисков, блеск как в шоуруме',
        image: '/images/portfolio/d08-wheel-after.jpg',
        alt: 'Чистый диск и чернёная резина',
    },
    {
        title: 'Моторный отсек',
        desc: 'Аккуратная мойка и детейлинг под капотом',
        image: '/images/sale-ready/engine.jpg',
        alt: 'Чистый моторный отсек после мойки',
    },
    {
        title: 'Финиш для показа',
        desc: 'Антидождь, защита и подготовка к фото для объявления',
        image: '/images/sale-ready/listing.jpg',
        alt: 'Автомобиль после подготовки, кадр как для объявления',
    },
];

const benefits = [
    { value: '+15%', label: 'к цене продажи' },
    { value: '×2', label: 'быстрее находится покупатель' },
    { value: '360°', label: 'полный охват деталей' },
];

function SaleReadyVideo() {
    const videoRef = useRef(null);
    const [loadVideo, setLoadVideo] = useState(false);

    useEffect(() => {
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduceMotion) return undefined;

        const start = () => setLoadVideo(true);
        if ('requestIdleCallback' in window) {
            const id = window.requestIdleCallback(start, { timeout: 1800 });
            return () => window.cancelIdleCallback(id);
        }
        const t = window.setTimeout(start, 400);
        return () => window.clearTimeout(t);
    }, []);

    useEffect(() => {
        const video = videoRef.current;
        if (!video || !loadVideo) return undefined;
        video.load();
        video.play().catch(() => {});
        return undefined;
    }, [loadVideo]);

    return (
        <div className="relative aspect-video w-full bg-[#070d14]">
            <img
                src="/videos/sale-ready-360-poster.jpg"
                alt=""
                aria-hidden="true"
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
                    loadVideo ? 'opacity-0' : 'opacity-100'
                }`}
            />
            <video
                ref={videoRef}
                className="absolute inset-0 h-full w-full object-cover"
                autoPlay={loadVideo}
                muted
                loop
                playsInline
                preload="none"
                poster="/videos/sale-ready-360-poster.jpg"
                aria-label="Коммерческое видео подготовки автомобиля к продаже"
            >
                {loadVideo && <source src="/videos/sale-ready-360.mp4" type="video/mp4" />}
            </video>
        </div>
    );
}

export default function SaleReady360({ scrollToId }) {
    return (
        <section
            id="Продажа"
            className="relative py-14 sm:py-20 overflow-hidden"
        >
            <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#071018] via-[#0a1520] to-[#05080c]" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-emerald-500/5 blur-3xl pointer-events-none" />

            <div className="container mx-auto max-w-6xl px-4">
                <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
                    <div>
                        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-emerald-400 border border-emerald-500/30 bg-emerald-500/10">
                            Sale Ready 360°
                        </span>

                        <h2 className="mt-4 text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-white leading-tight text-balance">
                            Подготовим авто к продаже
                            <span className="text-emerald-400"> на 360°</span>
                            — чтобы перед покупателем оно сияло
                        </h2>

                        <p className="mt-5 text-gray-300 text-base sm:text-lg leading-relaxed">
                            Полный комплекс детейлинга: снаружи, внутри и в каждой детали.
                            Автомобиль выглядит как из салона — покупатель видит ухоженную машину
                            и готов платить больше.
                        </p>

                        <div className="mt-8 grid grid-cols-3 gap-3 sm:gap-6">
                            {benefits.map((item) => (
                                <div
                                    key={item.label}
                                    className="text-center p-3 sm:p-4 rounded-xl bg-[#0c1826]/80 border border-[#1b3247]"
                                >
                                    <div className="text-xl sm:text-2xl font-bold text-emerald-400">
                                        {item.value}
                                    </div>
                                    <div className="text-[10px] sm:text-xs text-gray-400 mt-1 leading-tight">
                                        {item.label}
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-8 flex flex-col sm:flex-row gap-3">
                            <button
                                type="button"
                                onClick={() => {
                                    if (typeof window !== 'undefined') {
                                        window.dispatchEvent(new CustomEvent('open-lead-modal'));
                                    }
                                }}
                                className="w-full sm:w-auto px-8 py-3.5 rounded-full font-semibold text-white bg-gradient-to-r from-emerald-500 to-green-500 hover:opacity-90 transition shadow-lg shadow-emerald-500/20"
                            >
                                Отправить заявку
                            </button>
                            <button
                                type="button"
                                onClick={() => scrollToId?.('Цены')}
                                className="w-full sm:w-auto px-8 py-3.5 rounded-full font-semibold text-white border border-[#1b3247] hover:border-emerald-500/50 hover:text-emerald-300 transition"
                            >
                                Смотреть пакет Sale Ready
                            </button>
                        </div>
                    </div>

                    <div className="relative">
                        <div className="relative overflow-hidden rounded-2xl border border-[#1b3247] bg-[#070d14] shadow-2xl shadow-emerald-500/10 sm:rounded-3xl">
                            <SaleReadyVideo />
                        </div>
                    </div>
                </div>

                <div className="mt-14 sm:mt-16">
                    <h3 className="text-center text-xl sm:text-2xl font-semibold text-white mb-8">
                        Что входит в подготовку 360°
                    </h3>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                        {zones.map((zone, i) => (
                            <article
                                key={zone.title}
                                className="group overflow-hidden rounded-2xl bg-[#0c1826]/60 border border-[#1b3247] hover:border-emerald-500/40 transition-all duration-300"
                            >
                                <div className="relative">
                                    <OptimizedImage
                                        src={zone.image}
                                        alt={zone.alt}
                                        aspectRatio="16 / 9"
                                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                    />
                                    <span className="absolute top-3 left-3 rounded-lg bg-black/70 px-2 py-1 text-xs font-mono text-emerald-300">
                                        {String(i + 1).padStart(2, '0')}
                                    </span>
                                </div>
                                <div className="p-5">
                                    <h4 className="text-lg font-semibold text-white group-hover:text-emerald-300 transition-colors">
                                        {zone.title}
                                    </h4>
                                    <p className="mt-2 text-sm text-gray-400 leading-relaxed">
                                        {zone.desc}
                                    </p>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>

                <div className="mt-10 sm:mt-12 p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-emerald-500/10 via-[#0c1826] to-green-500/10 border border-emerald-500/20 text-center">
                    <p className="text-lg sm:text-xl text-white font-medium text-balance">
                        Первое впечатление решает всё — покупатель оценивает машину за 30 секунд.
                        <span className="text-emerald-400"> Мы сделаем так, чтобы она сияла.</span>
                    </p>
                </div>
            </div>
        </section>
    );
}
