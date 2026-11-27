import { Link } from '@inertiajs/react';
import { addons, faqs, steps, warrantyRows } from '@/data/catalog';
import { site } from '@/config/site';

const mapsPlace =
    'https://www.google.com/maps/place/%D0%9F%D0%BE%D0%BB%D0%B8%D1%80%D0%BE%D0%B2%D0%BA%D0%B0+%D0%B0%D0%B2%D1%82%D0%BE%D0%BC%D0%BE%D0%B1%D0%B8%D0%BB%D0%B5%D0%B9/@47.0374211,28.7615023,17z';

const mapsEmbed =
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2720.06!2d28.758927!3d47.0374211!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40cbd7007acefa6f%3A0xca8f2c22dc797176!2z0J_QvtC70LjRgNC-0LLQutCwINCw0LLRgtC-0LzQvtCx0LjQu9C10Lk!5e0!3m2!1sru!2smd!4v1740000000000!5m2!1sru!2smd';

export function Warranty() {
    return (
        <section className="mx-auto max-w-6xl px-4 py-12">
            <h2 className="text-3xl font-semibold text-white">Гарантия</h2>
            <p className="mt-3 max-w-2xl text-base text-[#c5d4e4]">
                Один срок на одну услугу. Марку состава и плёнки называем до старта, когда выбран объём работ.
            </p>
            <div className="mt-6 overflow-x-auto rounded-2xl border border-[#1b3247]">
                <table className="min-w-[720px] w-full text-left text-base">
                    <thead className="bg-[#0c1826] text-[#9fb3c7]">
                        <tr>
                            {['Услуга', 'Срок', 'Что покрывает', 'Что не покрывает'].map((cell) => (
                                <th key={cell} className="px-4 py-3 font-medium">{cell}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {warrantyRows.map((row) => (
                            <tr key={row[0]} className="border-t border-[#1b3247] text-[#d5e2ee]">
                                {row.map((cell) => (
                                    <td key={cell} className="px-4 py-3 align-top">{cell}</td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </section>
    );
}

export function Process() {
    return (
        <section className="mx-auto max-w-6xl px-4 py-12">
            <h2 className="text-3xl font-semibold text-white">Как проходит визит</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {steps.map((step) => (
                    <article key={step.n} className="rounded-2xl border border-[#1b3247] p-5">
                        <p className="text-sm text-blue-300">{step.n}</p>
                        <h3 className="mt-2 text-xl font-semibold text-white">{step.title}</h3>
                        <p className="mt-2 text-base text-[#c5d4e4]">{step.text}</p>
                    </article>
                ))}
            </div>
        </section>
    );
}

export function Addons() {
    return (
        <section className="mx-auto max-w-6xl px-4 py-12">
            <h2 className="text-3xl font-semibold text-white">Дополнения</h2>
            <p className="mt-3 text-base text-[#c5d4e4]">Каждую позицию можно добавить к пакету. Сумма — после осмотра.</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {addons.map((item) => (
                    <article key={item.title} className="rounded-2xl border border-[#1b3247] p-5">
                        <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                        <p className="mt-2 text-base text-[#c5d4e4]">{item.text}</p>
                        <p className="mt-3 text-base text-white">После осмотра</p>
                        {item.href ? (
                            <Link href={item.href} className="mt-4 inline-block text-base text-blue-300">
                                Подробнее
                            </Link>
                        ) : (
                            <a href={`/?service=${encodeURIComponent(item.service)}#zayavka`} className="mt-4 inline-block text-base text-blue-300">
                                Добавить в заявку
                            </a>
                        )}
                    </article>
                ))}
            </div>
        </section>
    );
}

export function Studio() {
    const directions = `https://www.google.com/maps/dir/?api=1&destination=${site.geo.lat},${site.geo.lng}&travelmode=driving`;

    return (
        <section id="studiya" className="mx-auto max-w-6xl px-4 py-12">
            <h2 className="text-3xl font-semibold text-white">Студия</h2>
            <div className="mt-6 grid gap-6 lg:grid-cols-2">
                <div>
                    <p className="text-xl font-semibold text-white">{site.name}</p>
                    <p className="mt-2 text-base text-[#d5e2ee]">{site.address.full}</p>
                    <p className="mt-1 text-base text-[#d5e2ee]">{site.hours}</p>
                    <p className="mt-4 text-base text-[#c5d4e4]">
                        Машину принимает мастер на адресе студии. Фото входа поставим отдельным кадром с вывеской, чтобы его было видно до приезда.
                    </p>
                    <p className="mt-4 text-base text-[#c5d4e4]">
                        Материалы: пасту, керамику и плёнку называем до начала работ, когда понятен объём.
                    </p>
                    <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                        <a href={directions} className="btn-blue">
                            Проложить маршрут
                        </a>
                        <a href={mapsPlace} className="rounded-xl border border-[#2a4158] px-5 py-3 text-center text-base text-white">
                            Открыть в Google
                        </a>
                    </div>
                    <a href={mapsPlace} className="mt-4 inline-block text-base text-blue-300">
                        Отзывы в Google
                    </a>
                </div>
                <iframe
                    src={mapsEmbed}
                    title={`${site.name}, ${site.address.full}`}
                    className="h-72 w-full rounded-2xl border border-[#1b3247]"
                    loading="lazy"
                />
            </div>
        </section>
    );
}

export function Faq() {
    return (
        <section id="faq" className="mx-auto max-w-6xl px-4 py-12">
            <h2 className="text-3xl font-semibold text-white">Вопросы перед записью</h2>
            <div className="mt-6 space-y-3">
                {faqs.map((item) => (
                    <details key={item.q} className="rounded-2xl border border-[#1b3247] px-5 py-4">
                        <summary className="cursor-pointer text-base font-semibold text-white">{item.q}</summary>
                        <p className="mt-3 text-base text-[#c5d4e4]">{item.a}</p>
                    </details>
                ))}
            </div>
        </section>
    );
}
