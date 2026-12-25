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

	async function showSettings() {
		const settings = await school.settings();
		window.showContactDetails({ whatsapp: settings.whatsapp });
	}

	const notices = document.querySelector('[data-live="notices"]');
	const staff = document.querySelector('[data-live="staff"]');
	const quietly = (work) => work.catch((error) => console.warn(error.message));
	if (notices) quietly(showNotices(notices));
	if (staff) quietly(showStaff(staff));
	if (document.querySelector('[data-contact="whatsapp"]')) quietly(showSettings());
})();
