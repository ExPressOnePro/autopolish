import { site } from '@/config/site';

export function whatsappLink(service = '') {
    const text = service
        ? `Здравствуйте, хочу записаться. Услуга: ${service}.`
        : 'Здравствуйте, хочу записаться на детейлинг.';

    return `https://wa.me/${site.phoneDigits}?text=${encodeURIComponent(text)}`;
}

export function buildLeadMessage({ service, car, body, date, comment }) {
    return [
        service && `Услуга: ${service}`,
        car && `Марка: ${car}`,
        body && `Класс: ${body}`,
        date && `Удобный день: ${date}`,
        comment && `Комментарий: ${comment}`,
    ]
        .filter(Boolean)
        .join('\n')
        .slice(0, 500);
}
