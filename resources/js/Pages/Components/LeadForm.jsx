import { useEffect, useState } from 'react';
import { usePage } from '@inertiajs/react';
import axiosInstance from '@/Pages/axiosInstance.js';
import { bodyClasses } from '@/data/catalog';
import { site } from '@/config/site';
import { buildLeadMessage, whatsappLink } from '@/utils/lead';

const fieldClass =
    'w-full rounded-xl border border-[#1b3247] bg-[#101f30] px-4 py-3 text-base text-white placeholder:text-[#8ea3b8] focus:border-blue-500 focus:outline-none';

export default function LeadForm({
    id = 'zayavka',
    title = 'Запись',
    defaultService = '',
    lockService = false,
}) {
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [car, setCar] = useState('');
    const [body, setBody] = useState(bodyClasses[0]);
    const [service, setService] = useState(defaultService);
    const [date, setDate] = useState('');
    const [comment, setComment] = useState('');
    const [status, setStatus] = useState('');
    const [sent, setSent] = useState(false);
    const page = usePage();

    useEffect(() => {
        const query = page.url.includes('?') ? page.url.split('?')[1].split('#')[0] : '';
        const preset = new URLSearchParams(query).get('service');
        if (preset) {
            setService(preset);
        }
    }, [page.url]);

    useEffect(() => {
        const onPick = (event) => {
            if (event.detail) {
                setService(event.detail);
            }
        };
        window.addEventListener('prime-service', onPick);
        return () => window.removeEventListener('prime-service', onPick);
    }, []);

    const submit = async (event) => {
        event.preventDefault();

        if (!phone.trim()) {
            setStatus('Укажите телефон.');
            return;
        }

        const message = buildLeadMessage({ service, car, body, date, comment });
        const formData = new FormData();
        formData.append('name', name);
        formData.append('phone', phone);
        formData.append('message', message);
        setStatus('Отправка...');

        try {
            const response = await axiosInstance.post('/lead/send', formData);
            if (response.data.status === 'success') {
                setSent(true);
                setStatus('Заявка отправлена. Если удобнее, напишите сразу в WhatsApp.');
                setName('');
                setPhone('');
                setComment('');
            } else {
                setStatus(response.data.message || 'Не удалось отправить. Позвоните нам.');
            }
        } catch (error) {
            setStatus(`Не удалось отправить. Позвоните: ${site.phoneDisplay}`);
        }
    };

    return (
        <form id={id} onSubmit={submit} className="rounded-2xl border border-[#1b3247] bg-[#0c1826] p-5 sm:p-6">
            <h2 className="text-2xl font-semibold text-white">{title}</h2>
            <p className="mt-2 text-base text-[#c5d4e4]">Имя, телефон, марка и класс кузова. Услуга уже подставлена, если вы выбрали её выше.</p>

            <div className="mt-5 space-y-3">
                <label className="block text-base text-[#d5e2ee]">
                    Имя
                    <input className={`${fieldClass} mt-1`} value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" />
                </label>
                <label className="block text-base text-[#d5e2ee]">
                    Телефон
                    <input
                        className={`${fieldClass} mt-1`}
                        value={phone}
                        onChange={(event) => setPhone(event.target.value)}
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        required
                        placeholder={site.phoneDisplay}
                    />
                </label>
                <label className="block text-base text-[#d5e2ee]">
                    Услуга
                    <input
                        className={`${fieldClass} mt-1`}
                        value={service}
                        data-service-field
                        onChange={(event) => setService(event.target.value)}
                        readOnly={lockService}
                    />
                </label>
                <label className="block text-base text-[#d5e2ee]">
                    Марка и модель
                    <input className={`${fieldClass} mt-1`} value={car} onChange={(event) => setCar(event.target.value)} placeholder="Например, Toyota Camry" />
                </label>
                <label className="block text-base text-[#d5e2ee]">
                    Класс кузова
                    <select className={`${fieldClass} mt-1`} value={body} onChange={(event) => setBody(event.target.value)}>
                        {bodyClasses.map((item) => (
                            <option key={item}>{item}</option>
                        ))}
                    </select>
                </label>
                <label className="block text-base text-[#d5e2ee]">
                    Удобный день
                    <input className={`${fieldClass} mt-1`} value={date} onChange={(event) => setDate(event.target.value)} type="date" />
                </label>
                <label className="block text-base text-[#d5e2ee]">
                    Комментарий, если нужно
                    <textarea
                        className={`${fieldClass} mt-1 resize-none`}
                        rows={3}
                        value={comment}
                        onChange={(event) => setComment(event.target.value)}
                        placeholder="Царапины, салон, к какой дате"
                    />
                </label>
                <button type="submit" className="btn-blue w-full">
                    Отправить заявку
                </button>
            </div>

            {status && (
                <p className={`mt-4 text-base ${status.includes('Не удалось') || status.includes('Укажите') ? 'text-red-300' : 'text-[#c5d4e4]'}`}>
                    {status}
                </p>
            )}
            {sent && (
                <a
                    href={whatsappLink(service)}
                    className="mt-3 flex w-full items-center justify-center rounded-xl bg-[#1f8f4e] py-3 text-base font-semibold text-white"
                >
                    Написать в WhatsApp
                </a>
            )}
        </form>
    );
}
