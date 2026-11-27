import OptimizedImage from '@/Components/OptimizedImage';
import { GALLERY_PAIRS } from '@/data/galleryPairs';

function PairCard({ title, before, after }) {
    return (
        <article className="space-y-2">
            {title && (
                <h3 className="text-sm text-gray-400 font-medium px-0.5">{title}</h3>
            )}
            <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
                <div className="relative overflow-hidden rounded-lg border border-white/5">
                    <OptimizedImage
                        src={before}
                        alt={`${title || 'Работа'} — до`}
                        aspectRatio="16 / 10"
                        sizes="(max-width: 768px) 50vw, 25vw"
                        wrapperClassName="rounded-lg"
                    />
                    <span className="absolute top-2 left-2 text-[10px] sm:text-xs tracking-wide uppercase text-white/90 bg-black/55 px-1.5 py-0.5 rounded">
                        До
                    </span>
                </div>
                <div className="relative overflow-hidden rounded-lg border border-white/5">
                    <OptimizedImage
                        src={after}
                        alt={`${title || 'Работа'} — после`}
                        aspectRatio="16 / 10"
                        sizes="(max-width: 768px) 50vw, 25vw"
                        wrapperClassName="rounded-lg"
                    />
                    <span className="absolute top-2 left-2 text-[10px] sm:text-xs tracking-wide uppercase text-cyan-100/90 bg-black/55 px-1.5 py-0.5 rounded">
                        После
                    </span>
                </div>
            </div>
        </article>
    );
}

export default function Gallery() {
    return (
        <div className="mx-auto px-4 max-w-6xl">
            <h2 className="text-2xl sm:text-3xl mb-6 font-semibold text-center text-white">
                Галерея работ
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                {GALLERY_PAIRS.map((pair) => (
                    <PairCard
                        key={pair.id}
                        title={pair.title}
                        before={pair.before}
                        after={pair.after}
                    />
                ))}
            </div>
        </div>
    );
}
