import { useEffect, useId, useRef, useState } from 'react';
import axiosInstance from '@/Pages/axiosInstance.js';
import { site } from '@/config/site';

const fieldClass =
    'mt-1 w-full rounded-xl border border-[#1b3247] bg-[#101f30] px-4 py-3 text-base text-white placeholder:text-[#8ea3b8] focus:border-blue-500 focus:outline-none';

export default function LeadModal() {
    const [open, setOpen] = useState(false);
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [message, setMessage] = useState('');
    const [status, setStatus] = useState('');
    const [sending, setSending] = useState(false);
    const titleId = useId();
    const phoneRef = useRef(null);
    const closeBtnRef = useRef(null);

    const close = () => {
        if (sending) return;
        setOpen(false);
    };

    useEffect(() => {
        const onOpen = () => {
            setStatus('');
            setOpen(true);
        };
        window.addEventListener('open-lead-modal', onOpen);
        return () => window.removeEventListener('open-lead-modal', onOpen);
    }, []);

    useEffect(() => {
        if (!open) return undefined;

        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        window.setTimeout(() => phoneRef.current?.focus(), 30);

        const onKey = (e) => {
            if (e.key === 'Escape') close();
        };
        window.addEventListener('keydown', onKey);

        return () => {
            document.body.style.overflow = prevOverflow;
            window.removeEventListener('keydown', onKey);
        };
    }, [open, sending]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!phone.trim()) {
            setStatus('Укажите телефон — перезвоним в течение 15 минут.');
            phoneRef.current?.focus();
            return;
        }

        setSending(true);
        setStatus('Отправка...');

        const formData = new FormData();
        formData.append('name', name.trim());
        formData.append('phone', phone.trim());
        formData.append('message', message.trim());

        try {
            const res = await axiosInstance.post('/lead/send', formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });

            if (res.data?.status === 'success') {
                setStatus('Готово! Скоро свяжемся с вами.');
                setName('');
                setPhone('');
                setMessage('');
                window.setTimeout(() => {
                    setOpen(false);
                    setStatus('');
                }, 1600);
            } else {
                setStatus(res.data?.message || 'Не удалось отправить. Попробуйте ещё раз.');
            }
        } catch (err) {
            console.error(err);
            setStatus(`Ошибка сети. Позвоните: ${site.phoneDisplay}`);
        } finally {
            setSending(false);
        }
    };

    if (!open) return null;

    const statusTone =
        status.includes('Ошибка') || status.includes('Не удалось') || status.includes('Укажите')
            ? 'text-red-400'
            : status === 'Отправка...'
              ? 'text-gray-400'
              : status.includes('Готово')
                ? 'text-green-400'
                : 'text-gray-400';

    return (
        <div className="fixed inset-0 z-[80] flex items-end justify-center sm:items-center p-0 sm:p-4">
            <button
                type="button"
                className="absolute inset-0 bg-black/65 backdrop-blur-[2px]"
                aria-label="Закрыть"
                onClick={close}
            />

            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby={titleId}
                className="relative z-10 w-full max-w-md overflow-hidden rounded-t-3xl border border-[#1b3247] bg-[#0a121c] shadow-2xl sm:rounded-3xl"
            >
                <div className="flex items-center justify-between border-b border-[#1b3247] px-5 py-4">
                    <div>
                        <h2 id={titleId} className="text-lg font-semibold text-white">
                            Оставить заявку
                        </h2>
                        <p className="mt-0.5 text-sm text-[#9bb3c9]">Перезвоним в течение 15 минут</p>
                    </div>
                    <button
                        ref={closeBtnRef}
                        type="button"
                        onClick={close}
                        disabled={sending}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#1b3247] text-white disabled:opacity-50"
                        aria-label="Закрыть"
                    >
                        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                            <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                        </svg>
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-3 p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
                    <label className="block text-sm text-[#d5e2ee]">
                        Имя
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            autoComplete="name"
                            className={fieldClass}
                        />
                    </label>

                    <label className="block text-sm text-[#d5e2ee]">
                        Телефон
                        <input
                            ref={phoneRef}
                            type="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            required
                            inputMode="tel"
                            autoComplete="tel"
                            placeholder={site.phoneDisplay}
                            className={fieldClass}
                        />
                    </label>

                    <label className="block text-sm text-[#d5e2ee]">
                        Что нужно сделать
                        <textarea
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            rows={3}
                            placeholder="Марка, модель, услуга"
                            className={`${fieldClass} resize-none`}
                        />
                    </label>

                    <button type="submit" disabled={sending} className="btn-blue w-full disabled:opacity-60">
                        {sending ? 'Отправка...' : 'Отправить заявку'}
                    </button>

                    {status && <p className={`text-center text-sm ${statusTone}`}>{status}</p>}

                    <div className="grid grid-cols-2 gap-2 pt-1">
                        <a
                            href={`tel:${site.phone}`}
                            className="rounded-full border border-[#1b3247] py-2.5 text-center text-sm text-white"
                        >
                            Позвонить
                        </a>
                        <a
                            href={site.whatsapp}
                            target="_blank"
                            rel="noreferrer"
                            className="rounded-full bg-[#1f8f4e] py-2.5 text-center text-sm font-semibold text-white"
                        >
                            WhatsApp
                        </a>
                    </div>
                </form>
            </div>
        </div>
    );
}

export function openLeadModal() {
    if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('open-lead-modal'));
    }
}
