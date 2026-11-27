import { openLeadModal } from '@/Pages/Components/LeadModal.jsx';
import { site } from '@/config/site';

const place = {
    name: site.legalName,
    address: site.address.full,
    lat: site.geo.lat,
    lng: site.geo.lng,
};

const mapsPlaceUrl =
    'https://www.google.com/maps/place/%D0%9F%D0%BE%D0%BB%D0%B8%D1%80%D0%BE%D0%B2%D0%BA%D0%B0+%D0%B0%D0%B2%D1%82%D0%BE%D0%BC%D0%BE%D0%B1%D0%B8%D0%BB%D0%B5%D0%B9/@47.0374211,28.7615023,17z';

const mapsDirections =
    `https://www.google.com/maps/dir/?api=1&destination=${place.lat},${place.lng}&travelmode=driving`;

const mapsEmbed =
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2720.06!2d28.758927!3d47.0374211!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40cbd7007acefa6f%3A0xca8f2c22dc797176!2z0J_QvtC70LjRgNC-0LLQutCwINCw0LLRgtC-0LzQvtCx0LjQu9C10Lk!5e0!3m2!1sru!2smd!4v1740000000000!5m2!1sru!2smd';

export default function Contact() {
    return (
        <section className="px-4 py-10 sm:py-14">
            <div className="mx-auto max-w-2xl">
                <div className="mb-8 text-center">
                    <h2 className="text-2xl font-bold text-white sm:text-3xl">Контакты</h2>
                    <p className="mt-2 text-sm text-gray-400 sm:text-base">
                        Полировка авто в Кишинёве — звоните или оставьте заявку
                    </p>
                </div>

                <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <a
                        href={`tel:${site.phone}`}
                        className="btn-blue flex-col gap-1 !rounded-full text-sm"
                    >
                        <span>Позвонить</span>
                        <span className="text-xs opacity-90">{site.phoneDisplay}</span>
                    </a>
                    <a
                        href={site.whatsapp}
                        target="_blank"
                        rel="noreferrer"
                        className="flex flex-col items-center justify-center gap-1 rounded-full bg-green-600 px-4 py-3 text-sm font-medium text-white transition hover:bg-green-700"
                    >
                        <span>WhatsApp</span>
                        <span className="text-xs opacity-90">{site.phoneDisplay}</span>
                    </a>
                    <a
                        href={site.telegram}
                        target="_blank"
                        rel="noreferrer"
                        className="flex flex-col items-center justify-center gap-1 rounded-full border border-[#1b3247] bg-[#0c1826] px-4 py-3 text-sm font-medium text-white transition hover:border-blue-500"
                    >
                        <span>Telegram</span>
                        <span className="text-xs opacity-90">{site.phoneDisplay}</span>
                    </a>
                </div>

                <div className="mb-6 rounded-2xl border border-[#1b3247] bg-[#0c1826] p-5 text-center sm:p-6">
                    <p className="font-medium text-white">{place.name}</p>
                    <p className="mt-1 text-sm text-gray-300">{place.address}</p>
                    <p className="mt-2 text-sm text-gray-400">{site.hours}</p>

                    <button
                        type="button"
                        onClick={openLeadModal}
                        className="btn-blue mt-5 w-full sm:w-auto sm:min-w-[240px]"
                    >
                        Отправить заявку
                    </button>

                    <div className="mt-4 flex flex-col justify-center gap-2 sm:flex-row">
                        <a
                            href={mapsDirections}
                            target="_blank"
                            rel="noreferrer"
                            className="btn-blue gap-2 !px-5 !py-2.5 text-sm"
                        >
                            Проложить маршрут
                        </a>
                        <a
                            href={mapsPlaceUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center justify-center gap-2 rounded-full border border-[#1b3247] bg-[#101f30] px-5 py-2.5 text-sm font-medium text-blue-400 transition hover:border-blue-500"
                        >
                            Google Maps
                        </a>
                    </div>
                </div>

                <div className="h-56 overflow-hidden rounded-xl border border-[#1b3247] sm:h-72">
                    <iframe
                        src={mapsEmbed}
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title={`${place.name} — ${place.address}`}
                    />
                </div>
            </div>
        </section>
    );
}
