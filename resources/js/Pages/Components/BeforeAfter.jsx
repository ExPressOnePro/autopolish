import BeforeAfterSlider from '@/Components/BeforeAfterSlider';

export default function BeforeAfter({ before, after }) {
    return (
        <section id="process" className="container mx-auto py-10 sm:py-14 max-w-6xl px-4">
            <div className="text-center sm:text-left mb-6 sm:mb-8">
                <h2 className="text-2xl sm:text-3xl font-semibold text-white">
                    До / После
                </h2>
            </div>

            <BeforeAfterSlider
                before={before}
                after={after}
                autoDemo
            />
        </section>
    );
}
