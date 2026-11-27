import { Link } from '@inertiajs/react';
import SeoHead from '@/Components/SeoHead';
import OptimizedImage from '@/Components/OptimizedImage';
import { bodyClasses, priceLine, serviceBySlug } from '@/data/catalog';
import SiteChrome from '@/Pages/Components/SiteChrome';
import Works from '@/Pages/Components/Works';
import LeadForm from '@/Pages/Components/LeadForm';
import { site } from '@/config/site';
import { whatsappLink } from '@/utils/lead';

export default function ServicePage({ slug, siteUrl }) {
    const service = serviceBySlug(slug);

    if (!service) {
        return (
            <SiteChrome>
                <div className="mx-auto max-w-3xl px-4 py-20">
                    <h1 className="text-3xl font-semibold text-white">Услуга не найдена</h1>
                    <Link href="/" className="mt-4 inline-block text-base text-blue-300">На главную</Link>
                </div>
            </SiteChrome>
        );
    }

    const title = `${service.title} в Кишинёве — ${site.name}`;

    return (
        <SiteChrome>
            <SeoHead
                title={title}
                description={`${service.result} ${site.address.full}. ${priceLine}`}
                url={siteUrl ? `${siteUrl}/uslugi/${service.slug}` : undefined}
                image={service.image}
                service={{ name: `${service.title} в Кишинёве`, description: service.result }}
            />
            <article className="mx-auto max-w-6xl px-4 py-10">
                <p className="text-sm font-semibold uppercase tracking-[0.14em] text-blue-300">{site.address.city}</p>
                <h1 className="mt-3 max-w-3xl text-4xl font-semibold text-white text-balance">{service.title} в Кишинёве</h1>
                <p className="mt-4 max-w-3xl text-base text-[#d5e2ee]">{service.result}</p>
                <p className="mt-3 text-base text-[#c5d4e4]">{priceLine}</p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                    <a href={whatsappLink(service.title)} className="rounded-xl bg-[#1f8f4e] px-5 py-3 text-center text-base font-semibold text-white">
                        Написать в WhatsApp
                    </a>
                    <a href="#zayavka" className="rounded-xl border border-[#2a4158] px-5 py-3 text-center text-base font-semibold text-white">
                        Оставить заявку
                    </a>
                </div>

                <div className="mt-8 overflow-hidden rounded-3xl border border-[#1b3247]">
                    <OptimizedImage src={service.image} alt={service.title} aspectRatio="16 / 9" priority sizes="100vw" />
                </div>

                <div className="mt-8 grid gap-4 sm:grid-cols-3">
                    {bodyClasses.map((item) => (
                        <div key={item} className="rounded-2xl border border-[#1b3247] p-4">
                            <p className="text-base font-semibold text-white">{item}</p>
                            <p className="text-base text-[#c5d4e4]">После осмотра</p>
                        </div>
                    ))}
                </div>

                <div className="mt-8 grid gap-6 lg:grid-cols-2">
                    <section>
                        <h2 className="text-2xl font-semibold text-white">Кому подходит</h2>
                        <p className="mt-3 text-base text-[#d5e2ee]">{service.forWhom}</p>
                        <p className="mt-3 text-base text-[#d5e2ee]">{service.notFor}</p>
                    </section>
                    <section>
                        <h2 className="text-2xl font-semibold text-white">Что входит</h2>
                        <ul className="mt-3 space-y-2 text-base text-[#d5e2ee]">
                            {service.includes.map((item) => (
                                <li key={item}>{item}</li>
                            ))}
                        </ul>
                        <p className="mt-4 text-base text-white">Срок: {service.duration}</p>
                        <p className="mt-1 text-base text-[#c5d4e4]">Гарантия: {service.warranty}</p>
                    </section>
                </div>

                <h2 className="mt-10 text-2xl font-semibold text-white">Объём работ</h2>
                <div className="mt-4 grid gap-4 lg:grid-cols-3">
                    {service.levels.map((level) => (
                        <article key={level.name} className="rounded-2xl border border-[#1b3247] p-5">
                            <h3 className="text-xl font-semibold text-white">{level.name}</h3>
                            <p className="mt-2 text-base text-[#c5d4e4]">{level.text}</p>
                        </article>
                    ))}
                </div>

                {service.zones && (
                    <>
                        <h2 className="mt-10 text-2xl font-semibold text-white">Зоны плёнки</h2>
                        <div className="mt-4 grid gap-4 sm:grid-cols-2">
                            {service.zones.map((zone) => (
                                <article key={zone.name} className="rounded-2xl border border-[#1b3247] p-5">
                                    <h3 className="text-xl font-semibold text-white">{zone.name}</h3>
                                    <p className="mt-2 text-base text-[#c5d4e4]">{zone.text}</p>
                                    <p className="mt-3 text-base text-white">Сумма после осмотра</p>
                                </article>
                            ))}
                        </div>
                    </>
                )}
            </article>

            {service.works.length > 0 ? (
                <Works
                    onlyIds={service.works}
                    heading="До и после"
                    intro="Сравнение по этой задаче. Ползунок один: выберите кадр ниже."
                />
            ) : (
                <p className="mx-auto max-w-6xl px-4 text-base text-[#c5d4e4]">
                    Фото оклейки показываем на осмотре: кромки и зоны зависят от конкретной машины.
                </p>
            )}

            <section className="mx-auto max-w-3xl px-4 py-12">
                <LeadForm title={`Запись: ${service.title}`} defaultService={service.title} lockService />
            </section>
        </SiteChrome>
    );
}
