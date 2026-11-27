import { useMemo, useState } from 'react';
import { Link } from '@inertiajs/react';
import BeforeAfterSlider from '@/Components/BeforeAfterSlider';
import { workFilters, works } from '@/data/catalog';

export default function Works({ onlyIds = null, heading = 'Работы', intro = 'Шесть результатов. Марку машины подписываем, когда она точно известна по кадру.' }) {
    const source = onlyIds
        ? onlyIds.map((id) => works.find((item) => item.id === id)).filter(Boolean)
        : works.filter((item) => item.featured);

    const [filter, setFilter] = useState('all');
    const visible = useMemo(() => {
        if (onlyIds || filter === 'all') {
            return source;
        }
        return source.filter((item) => item.category === filter);
    }, [filter, onlyIds, source]);

    const [activeId, setActiveId] = useState(visible[0]?.id);
    const active = visible.find((item) => item.id === activeId) || visible[0];

    const selectFilter = (next) => {
        setFilter(next);
        const pool = next === 'all' ? source : source.filter((item) => item.category === next);
        setActiveId(pool[0]?.id);
    };

    if (!active) {
        return null;
    }

    return (
        <section id={onlyIds ? undefined : 'raboty'} className="mx-auto max-w-6xl px-4 py-12">
            <h2 className="text-3xl font-semibold text-white">{heading}</h2>
            <p className="mt-3 max-w-2xl text-base text-[#c5d4e4]">{intro}</p>

            {!onlyIds && (
                <div className="mt-6 flex gap-2 overflow-x-auto pb-1">
                    {workFilters.map((item) =>
                        item.href ? (
                            <Link
                                key={item.id}
                                href={item.href}
                                className="shrink-0 rounded-full border border-[#2a4158] px-4 py-2 text-base text-white"
                            >
                                {item.label}
                            </Link>
                        ) : (
                            <button
                                key={item.id}
                                type="button"
                                onClick={() => selectFilter(item.id)}
                                className={`shrink-0 px-4 py-2 text-base ${
                                    filter === item.id
                                        ? 'btn-blue !px-4 !py-2'
                                        : 'rounded-full border border-[#2a4158] text-white'
                                }`}
                            >
                                {item.label}
                            </button>
                        ),
                    )}
                </div>
            )}

            <div className="mt-6">
                <BeforeAfterSlider before={active.before} after={active.after} autoDemo={false} />
                <p className="mt-3 text-base text-white">{active.title}</p>
                <p className="text-base text-[#c5d4e4]">{active.result} Тяните ползунок, чтобы сравнить.</p>
            </div>

            <div className="mt-4 flex gap-3 overflow-x-auto pb-2 lg:grid lg:grid-cols-6 lg:overflow-visible">
                {visible.map((item) => (
                    <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveId(item.id)}
                        className={`min-w-[70%] shrink-0 rounded-2xl border p-3 text-left lg:min-w-0 ${
                            item.id === active.id ? 'border-blue-500' : 'border-[#1b3247]'
                        }`}
                    >
                        <span className="block text-base font-medium text-white">{item.title}</span>
                        <span className="mt-1 block text-sm text-[#9fb3c7]">{item.result}</span>
                    </button>
                ))}
            </div>
        </section>
    );
}
