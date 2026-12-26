// Shows what the staff website saved in the database. If the database cannot be reached,
// the text already on the page stays.
(function () {
	if (!SchoolModel.isConnected()) return;
	const school = SchoolModel.connect(window.SCHOOL_DATABASE);

	function make(tag, className, text) {
		const element = document.createElement(tag);
		if (className) element.className = className;
		if (text) element.textContent = text;
		return element;
	}

	const LABELS = { urgent: 'Urgent', event: 'Event', info: 'News' };

	function noticeCard(notice) {
		const card = make('div', `notice-item notice-${notice.kind}`);
		const title = make('div', 'notice-title', `${notice.title} `);
		title.append(make('span', `notice-tag tag-${notice.kind}`, LABELS[notice.kind]));
		card.append(make('div', 'notice-date', SchoolModel.longDate(`${notice.notice_date}T00:00:00`)), title, make('p', 'keep-lines', notice.body));
		return card;
	}

	function staffCard(person) {
		const card = make('div', 'staff-card');
		if (person.photo_path) {
			const photo = make('img');
			photo.src = school.photoUrl(person.photo_path);
			photo.alt = `Photo of ${person.full_name}`;
			photo.width = 160;
			photo.height = 160;
			photo.loading = 'lazy';
			card.append(photo);
		} else {
			card.append(make('div', 'staff-initial', person.full_name.trim().charAt(0).toUpperCase()));
		}
		card.append(make('h4', '', person.full_name), make('p', 'staff-job', person.job_title));
		if (person.qualification) card.append(make('p', '', person.qualification));
		if (person.experience) card.append(make('p', '', `Experience: ${person.experience}`));
		if (person.about) card.append(make('p', 'keep-lines', person.about));
		return card;
	}

	async function showNotices(place) {
		const notices = await school.publishedNotices();
		place.replaceChildren(...(notices.length ? notices.map(noticeCard) : [make('p', '', 'There are no notices right now.')]));
	}

	async function showStaff(place) {
		const people = await school.publishedStaff();
		if (!people.length) return;
		place.replaceChildren(...people.map(staffCard));
		place.hidden = false;
		document.querySelectorAll('[data-until-staff]').forEach((element) => { element.hidden = true; });
	}

	// Shows what an admin changed on the staff website. The last known changes are kept in the browser
	// and shown at once, so a returning visitor does not see the old text first.
	const REMEMBERED = 'school-content';

	function applyContent(rows) {
		const changes = new Map(rows.map((row) => [row.key, row]));
		document.querySelectorAll('[data-edit]').forEach((element) => {
			const row = changes.get(element.dataset.edit);
			if (row) SchoolContent.write(element, row.value, { alt: row.alt, photoUrl: (path) => school.photoUrl(path, 'site-photos') });
		});
	}

	async function showContent() {
		let remembered = '[]';
		try {
			remembered = localStorage.getItem(REMEMBERED) || '[]';
			applyContent(JSON.parse(remembered));
		} catch { /* Storage can be turned off. The page then only waits for the database. */ }
		const rows = await school.siteContent();
		const latest = JSON.stringify(rows);
		if (latest === remembered) return;
		applyContent(rows);
		try { localStorage.setItem(REMEMBERED, latest); } catch { /* See above. */ }
	}

	async function showJobs(place, choices) {
		const jobs = await school.openJobs();
		const categories = [...new Set(jobs.map((job) => job.category))];
		place.replaceChildren(...(jobs.length ? categories.map((category) => {
			const column = make('div', 'col-6 col-12-mobilep');
			column.append(make('h4', '', category), ...jobs.filter((job) => job.category === category).map((job) => {
				const text = make('p', 'keep-lines');
				text.append(make('b', '', job.title), `\n${job.requirements}`);
				return text;
			}));
			return column;
		}) : [make('p', 'col-12', 'There are no open positions right now. You can still send us your details.')]));

		const option = (title) => new Option(title, title);
		choices.replaceChildren(choices.options[0], ...(jobs.length ? categories.map((category) => {
			const group = make('optgroup');
			group.label = category;
			group.append(...jobs.filter((job) => job.category === category).map((job) => option(job.title)));
			return group;
		}) : [option('General application')]));
	}

	async function showSettings() {
		const { whatsapp, phone, email, address } = await school.settings();
		window.showContactDetails({ whatsapp });
		const link = (href, text) => {
			const item = make('li');
			const anchor = make('a', '', text);
			anchor.href = href;
			item.append(anchor);
			return item;
		};
		const items = [
			phone && link(`tel:${phone.replace(/[^\d+]/g, '')}`, phone),
			email && link(`mailto:${email}`, email),
			address && make('li', '', address)
		].filter(Boolean);
		const place = document.querySelector('[data-live="contact"]');
		place.replaceChildren(...items);
		place.hidden = !items.length;
	}

	const notices = document.querySelector('[data-live="notices"]');
	const staff = document.querySelector('[data-live="staff"]');
	const jobs = document.querySelector('[data-live="jobs"]');
	const quietly = (work) => work.catch((error) => console.warn(error.message));
	if (notices) quietly(showNotices(notices));
	if (staff) quietly(showStaff(staff));
	if (jobs) quietly(showJobs(jobs, document.querySelector('[data-live="job-choices"]')));
	quietly(showContent());
	quietly(showSettings());
})();
