import './bootstrap';
import '../css/app.css';

import { createRoot } from 'react-dom/client';
import { createInertiaApp } from '@inertiajs/react';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';

const appName = import.meta.env.VITE_APP_NAME || 'avtopolirovka.md';

createInertiaApp({
    title: (title) => {
        const value = `${title || ''}`.trim();
        if (!value) {
            return appName;
        }
        if (value === appName || value.endsWith(`| ${appName}`) || value.endsWith(`— ${appName}`)) {
            return value;
        }
        return `${value} | ${appName}`;
    },
    resolve: (name) => resolvePageComponent(`./Pages/${name}.jsx`, import.meta.glob('./Pages/**/*.jsx')),
    setup({ el, App, props }) {
        const root = createRoot(el);

        root.render(<App {...props} />);
    },
    progress: {
        color: '#4B5563',
    },
});
