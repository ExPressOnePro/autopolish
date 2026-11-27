/** Map old /storage/ paths to /images/ (same files, public is source of truth). */
const STORAGE_TO_PUBLIC = {
    'AutoPolish.jpg': '/images/AutoPolish.jpg',
    'before2.webp': '/images/before2.webp',
    'before.jpg': '/images/before2.webp',
    'after1.webp': '/images/after1.webp',
    'after.jpg': '/images/after1.webp',
    'cardPolish001.jpg': '/images/services/cardPolish001.jpg',
    '002.jpg': '/images/services/002.jpg',
    '003.jpg': '/images/services/003.jpg',
};

/** Redirect legacy /storage/ URLs to /images/ (public paths). */
export function normalizeImagePath(path) {
    if (!path) {
        return path;
    }

    let normalized = String(path);

    if (normalized.startsWith('http://') || normalized.startsWith('https://')) {
        try {
            normalized = new URL(normalized).pathname;
        } catch {
            return path;
        }
    }

    if (normalized.startsWith('/storage/images/')) {
        return normalized.replace('/storage/images/', '/images/');
    }

    if (normalized.startsWith('/storage/')) {
        const filename = normalized.split('/').pop();
        if (STORAGE_TO_PUBLIC[filename]) {
            return STORAGE_TO_PUBLIC[filename];
        }

        const relative = normalized.replace(/^\/storage\//, '');
        return `/images/${relative}`;
    }

    return normalized;
}

export function getImageFallbacks(path) {
    const normalized = normalizeImagePath(path);

    return [...new Set([normalized, path].filter(Boolean))];
}
