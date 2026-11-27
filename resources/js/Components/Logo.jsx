import { site } from '@/config/site';

export default function Logo({ className = 'h-10 w-auto object-contain' }) {
    return (
        <img
            src={site.logo}
            alt={site.logoAlt}
            width={328}
            height={328}
            decoding="async"
            className={className}
        />
    );
}
