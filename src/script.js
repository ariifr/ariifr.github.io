(function () {
    const STORAGE_KEY = 'theme';
    const root = document.documentElement;
    const toggleBtn = document.getElementById('theme-toggle');
    const themeColorMeta = document.getElementById('theme-color-meta');
    const yearEl = document.getElementById('year');
    const systemQuery = window.matchMedia('(prefers-color-scheme: dark)');

    function getActiveTheme() {
        const attr = root.getAttribute('data-theme');
        if (attr === 'light' || attr === 'dark') {
            return attr;
        }
        return systemQuery.matches ? 'dark' : 'light';
    }

    function syncThemeUI(theme) {
        const actionLabel = theme === 'dark' ? 'Aktifkan mode terang' : 'Aktifkan mode gelap';

        if (toggleBtn) {
            toggleBtn.setAttribute('aria-label', actionLabel);
            toggleBtn.setAttribute('title', actionLabel);
        }
        if (themeColorMeta) {
            themeColorMeta.setAttribute('content', theme === 'dark' ? '#0f0f0e' : '#f4f1ea');
        }
    }

    function readSavedTheme() {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            return saved === 'light' || saved === 'dark' ? saved : null;
        } catch (e) {
            return null;
        }
    }

    function saveTheme(theme) {
        try {
            localStorage.setItem(STORAGE_KEY, theme);
        } catch (e) {
            /* Ignore storage write restrictions */
        }
    }

    /* Initialize label and browser chrome color to match active theme */
    syncThemeUI(getActiveTheme());

    if (toggleBtn) {
        toggleBtn.addEventListener('click', function () {
            const nextTheme = getActiveTheme() === 'dark' ? 'light' : 'dark';
            root.setAttribute('data-theme', nextTheme);
            saveTheme(nextTheme);
            syncThemeUI(nextTheme);
        });
    }

    /* Track system preference live when user has not set a manual override */
    if (typeof systemQuery.addEventListener === 'function') {
        systemQuery.addEventListener('change', function (event) {
            if (!readSavedTheme()) {
                syncThemeUI(event.matches ? 'dark' : 'light');
            }
        });
    }

    if (yearEl) {
        yearEl.textContent = String(new Date().getFullYear());
    }
})();
