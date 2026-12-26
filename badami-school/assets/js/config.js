// The database that both websites use. Leave both empty to run without one: the school website
// then shows its built-in text, and its forms stay hidden.
// The key is the "publishable" one. It is meant to be public, because the database's own access
// rules decide what each person can see. Never put a "secret" or "service_role" key here.
window.SCHOOL_DATABASE = {
	url: 'https://yagscjgflummyxyuvhqc.supabase.co',
	key: 'sb_publishable_k6ehhWg2hA-A86_DBYBXbQ_29BJ2PJt'
};

// The address of the school website. The staff website's page editor reads the pages from here.
window.SCHOOL_WEBSITE = 'https://hsbiradar87.github.io/badami-school/';
