const storageKey = 'buchfreundis-theme';
const root = document.documentElement;
const toggle = document.getElementById('theme-toggle');
const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');

function getSavedTheme() {
	try {
		const theme = localStorage.getItem(storageKey);
		return theme === 'light' || theme === 'dark' ? theme : null;
	} catch {
		return null;
	}
}

function applyTheme(theme) {
	root.dataset.theme = theme;
	if (!toggle) return;

	const isDark = theme === 'dark';
	toggle.setAttribute('aria-pressed', String(isDark));
	toggle.title = isDark ? 'Switch to light mode' : 'Switch to dark mode';
}

applyTheme(root.dataset.theme === 'dark' ? 'dark' : 'light');

toggle?.addEventListener('click', () => {
	const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
	applyTheme(theme);
	try {
		localStorage.setItem(storageKey, theme);
	} catch {
		// The selected theme still applies when browser storage is unavailable.
	}
});

systemTheme.addEventListener('change', event => {
	if (!getSavedTheme()) {
		applyTheme(event.matches ? 'dark' : 'light');
	}
});
