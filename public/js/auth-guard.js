import { supabase } from '/js/supabase-client.js';

const protectedPaths = new Set(['/books-new/', '/settings/']);

async function guard() {
	const pathname = window.location.pathname;
	const normalizedPath = pathname.endsWith('/') ? pathname : `${pathname}/`;

	if (!protectedPaths.has(normalizedPath)) {
		document.documentElement.style.visibility = '';
		return;
	}

	try {
		const { data: { session } } = await supabase.auth.getSession();
		if (session) {
			document.documentElement.style.visibility = '';
		} else {
			window.location.href = '/login/';
		}
	} catch (e) {
		console.error('Auth guard failed:', e);
		document.documentElement.style.visibility = '';
	}
}

guard();
