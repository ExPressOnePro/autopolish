import { useEffect, useRef, useState } from 'react';

export default function BeforeAfterSlider({
    before,
    after,
    title = null,
    subtitle = null,
    className = '',
    aspectClass = 'aspect-[4/3] sm:aspect-[16/10]',
    autoDemo = true,
}) {
    const containerRef = useRef(null);
    const [width, setWidth] = useState(0);
    const [clip, setClip] = useState(28);
    const [interacted, setInteracted] = useState(false);
    const [hintVisible, setHintVisible] = useState(true);
    const demoRef = useRef({ running: false, raf: 0 });

    useEffect(() => {
        const node = containerRef.current;
        if (!node) return undefined;

        const update = () => setWidth(node.offsetWidth);
        update();
        const observer = new ResizeObserver(update);
        observer.observe(node);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!autoDemo || interacted) return undefined;

        const node = containerRef.current;
        if (!node) return undefined;

        const startDemo = () => {
            if (demoRef.current.running || interacted) return;
            demoRef.current.running = true;

            const keyframes = [
                { t: 0, v: 28 },
                { t: 900, v: 72 },
                { t: 1800, v: 38 },
                { t: 2600, v: 55 },
                { t: 3200, v: 48 },
            ];
            const started = performance.now();

            const tick = (now) => {
                if (interacted) return;
                const elapsed = now - started;
                let value = keyframes[keyframes.length - 1].v;

                for (let i = 0; i < keyframes.length - 1; i += 1) {
                    const a = keyframes[i];
                    const b = keyframes[i + 1];
                    if (elapsed >= a.t && elapsed <= b.t) {
                        const p = (elapsed - a.t) / (b.t - a.t);
                        const eased = p < 0.5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2;
                        value = a.v + (b.v - a.v) * eased;
                        break;
                    }
                    if (elapsed > b.t) value = b.v;
                }

                setClip(value);

                if (elapsed < keyframes[keyframes.length - 1].t) {
                    demoRef.current.raf = requestAnimationFrame(tick);
                } else {
                    demoRef.current.running = false;
                    setTimeout(() => setHintVisible(false), 1200);
                }
            };

            demoRef.current.raf = requestAnimationFrame(tick);
        };

        const io = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    startDemo();
                    io.disconnect();
                }
            },
            { threshold: 0.45 }
        );
        io.observe(node);

        return () => {
            io.disconnect();
            cancelAnimationFrame(demoRef.current.raf);
        };
    }, [autoDemo, interacted]);

    const markInteracted = () => {
        if (!interacted) {
            setInteracted(true);
            setHintVisible(false);
            cancelAnimationFrame(demoRef.current.raf);
            demoRef.current.running = false;
        }
    };

    const onRange = (e) => {
        markInteracted();
        setClip(Number(e.target.value));
    };

    return (
        <div className={className}>
            {(title || subtitle) && (
                <div className="mb-3 sm:mb-4">
                    {title && (
                        <h3 className="text-lg sm:text-xl font-semibold text-white">{title}</h3>
                    )}
                    {subtitle && (
                        <p className="text-sm text-gray-400 mt-1">{subtitle}</p>
                    )}
                </div>
            )}

            <div
                ref={containerRef}
                className={`relative rounded-xl sm:rounded-2xl border border-[#1b3247] overflow-hidden shadow-2xl bg-[#0c1826] ${aspectClass} group select-none`}
            >
                <img
                    src={after}
                    alt="После"
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    className="absolute inset-0 h-full w-full object-cover"
                />

                <div
                    className="absolute inset-y-0 left-0 overflow-hidden"
                    style={{ width: `${clip}%` }}
                >
                    <img
                        src={before}
                        alt="До"
                        loading="lazy"
                        decoding="async"
                        draggable={false}
                        className="absolute top-0 left-0 h-full max-w-none object-cover"
                        style={{ width: width > 0 ? width : '100%' }}
                    />
                </div>

                <input
                    type="range"
                    min="0"
                    max="100"
                    value={clip}
                    onChange={onRange}
                    onPointerDown={(e) => {
                        e.stopPropagation();
                        markInteracted();
                    }}
                    onTouchStart={(e) => e.stopPropagation()}
                    aria-label="Сравнение до и после — двигайте шкалу"
                    className="absolute inset-0 z-30 w-full h-full opacity-0 cursor-ew-resize touch-manipulation"
                    style={{ touchAction: 'none' }}
                />

                {/* Divider + handle */}
                <div className="absolute inset-0 pointer-events-none z-20">
                    <div
                        className="absolute top-0 bottom-0 w-0.5 bg-white/90 shadow-[0_0_16px_rgba(34,211,238,0.9)]"
                        style={{ left: `${clip}%` }}
                    />
                    <div
                        className={[
                            'absolute top-1/2 -translate-y-1/2 -translate-x-1/2',
                            'w-12 h-12 rounded-full bg-[#0c1826]/95 border-2 border-cyan-300',
                            'shadow-[0_0_24px_rgba(34,211,238,0.55)]',
                            'flex items-center justify-center text-cyan-200',
                            !interacted ? 'ba-handle-pulse' : '',
                        ].join(' ')}
                        style={{ left: `${clip}%` }}
                    >
                        <span className="text-sm font-bold tracking-tight">⟷</span>
                    </div>
                </div>

                <div className="absolute top-3 left-3 z-20 px-2.5 py-1 rounded-md bg-black/60 text-xs font-medium text-white backdrop-blur-sm border border-white/10">
                    До
                </div>
                <div className="absolute top-3 right-3 z-20 px-2.5 py-1 rounded-md bg-cyan-500/20 text-xs font-medium text-cyan-100 backdrop-blur-sm border border-cyan-400/30">
                    После
                </div>

                {/* Visible scrubber track */}
                <div className="absolute bottom-3 left-4 right-4 z-20 pointer-events-none">
                    <div className="h-1.5 rounded-full bg-white/15 overflow-hidden">
                        <div
                            className="h-full rounded-full bg-gradient-to-r from-white/40 to-cyan-400"
                            style={{ width: `${clip}%` }}
                        />
                    </div>
                    <div className="mt-2 flex justify-between text-[10px] sm:text-xs text-white/70">
                        <span>До</span>
                        <span className="text-cyan-200/90">Тяните шкалу</span>
                        <span>После</span>
                    </div>
                </div>

                {hintVisible && !interacted && (
                    <div className="absolute inset-x-0 top-1/2 -translate-y-[4.5rem] z-20 flex justify-center pointer-events-none px-4">
                        <div className="ba-hint-float px-3 py-2 rounded-full bg-black/70 border border-cyan-400/40 text-xs sm:text-sm text-white backdrop-blur-md shadow-lg">
                            Двигайте шкалу, чтобы увидеть разницу
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
