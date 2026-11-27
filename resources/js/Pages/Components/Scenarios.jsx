import { Link } from '@inertiajs/react';
import OptimizedImage from '@/Components/OptimizedImage';
import { scenarios, services } from '@/data/catalog';

export default function Scenarios() {
    return (
        <section id="uslugi" className="mx-auto max-w-6xl px-4 py-12">
            <h2 className="text-3xl font-semibold text-white">С чего начать</h2>
            <p className="mt-3 max-w-2xl text-base text-[#c5d4e4]">
                Выберите задачу. На странице услуги — результат, срок, гарантия и заявка с уже выбранной работой.
            </p>
            <div className="mt-8 grid gap-4 lg:grid-cols-3">
                {scenarios.map((item) => (
                    <Link key={item.title} href={item.href} className="overflow-hidden rounded-2xl border border-[#1b3247] bg-[#0c1826]">
                        <OptimizedImage src={item.image} alt={item.title} aspectRatio="16 / 10" sizes="(max-width: 1024px) 100vw, 33vw" />
                        <div className="p-5">
                            <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                            <p className="mt-2 text-base text-[#c5d4e4]">{item.text}</p>
                        </div>
                    </Link>
                ))}
            </div>
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
                {services.map((item) => (
                    <li key={item.slug}>
                        <Link href={`/uslugi/${item.slug}`} className="text-base text-blue-300">
                            {item.menu}
                        </Link>
                    </li>
                ))}
            </ul>
        </section>
    );
}
