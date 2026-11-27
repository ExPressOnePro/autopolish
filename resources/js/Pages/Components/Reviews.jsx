import { site } from '@/config/site';

function formatRating(value) {
    const rating = Number(value);
    if (!Number.isFinite(rating) || rating <= 0) {
        return null;
    }

    return rating.toFixed(1);
}

function StarRating({ rating }) {
    const score = Number(rating) || 0;

    return (
        <div className="flex items-center gap-0.5" aria-label={`Оценка ${score} из 5`}>
            {[1, 2, 3, 4, 5].map((star) => (
                <span
                    key={star}
                    className={`text-lg ${star <= score ? 'text-yellow-400' : 'text-gray-600'}`}
                >
                    ★
                </span>
            ))}
            {score > 0 && <span className="ml-1.5 text-sm font-medium text-yellow-400/90">{score}/5</span>}
        </div>
    );
}

export default function Reviews({
    initialReviews = [],
    averageRating = 0,
    totalReviews = 0,
    reviewsUrl = site.google.reviewsUrl,
    writeUrl = site.google.writeUrl,
}) {
    const reviews = initialReviews;
    const shownRating = formatRating(averageRating);
    const reviewCount = Number(totalReviews) || reviews.length;

    return (
        <section className="py-10 sm:py-14 px-4">
            <div className="max-w-5xl mx-auto">
                <div className="text-center mb-8 sm:mb-10">
                    <h2 className="text-2xl sm:text-3xl font-bold text-white">Отзывы в Google</h2>
                    <p className="mt-2 text-gray-400 text-sm sm:text-base">
                        Карточка «Полировка автомобилей», Str. Codrilor 8/5
                    </p>
                    {reviewCount > 0 && (
                        <a
                            href={reviewsUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="mt-4 inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-[#0c1826] border border-[#1b3247] hover:border-blue-500"
                        >
                            <span className="text-2xl font-bold text-yellow-400">★ {shownRating || '—'}</span>
                            <span className="text-base text-[#c5d4e4]">
                                {reviewCount} в Google
                            </span>
                        </a>
                    )}
                </div>

                {reviews.length === 0 ? (
                    <div className="text-center py-10 px-6 rounded-2xl bg-[#0c1826] border border-[#1b3247] mb-8">
                        <p className="text-base text-[#c5d4e4]">Отзывы сейчас не загрузились. Их можно прочитать в карточке Google.</p>
                    </div>
                ) : (
                    <div className="grid sm:grid-cols-2 gap-4 sm:gap-5 mb-8">
                        {reviews.map((review) => (
                            <article
                                key={review.id}
                                className="p-5 sm:p-6 rounded-2xl bg-[#0c1826] border border-[#1b3247]"
                            >
                                <div className="flex items-start justify-between gap-3 mb-3">
                                    <div>
                                        <p className="font-semibold text-white text-base">
                                            {review.name || 'Клиент Google'}
                                        </p>
                                        {review.relative_time && (
                                            <p className="text-xs text-gray-500 mt-0.5">{review.relative_time}</p>
                                        )}
                                    </div>
                                    <StarRating rating={review.rating} />
                                </div>
                                <p className="text-[#d5e2ee] text-base leading-relaxed">
                                    {review.message ? `«${review.message}»` : 'Оценка без текста.'}
                                </p>
                            </article>
                        ))}
                    </div>
                )}

                <div className="max-w-xl mx-auto flex flex-col sm:flex-row gap-3">
                    <a
                        href={reviewsUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex-1 py-3 rounded-xl border border-[#1b3247] text-center text-white hover:border-blue-500"
                    >
                        Все отзывы в Google
                    </a>
                    <a
                        href={writeUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-blue flex-1"
                    >
                        Оставить отзыв в Google
                    </a>
                </div>
            </div>
        </section>
    );
}
