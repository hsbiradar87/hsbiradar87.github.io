// The staff website: sign in, then one screen for each job. Hiding a screen here is only for
// convenience. The database's access rules (supabase/migrations) decide what each role can do.
(function () {
	const RANKS = { staff: 1, principal: 2, ceo: 3, admin: 4 };
	const ROLE_NAMES = { staff: 'Staff', principal: 'Principal', ceo: 'CEO', admin: 'Admin' };

	const view = document.getElementById('view');
	const menu = document.getElementById('menu');
	const person = document.getElementById('person');
	const messageBox = document.getElementById('message');

	let auth, data, profile = null;

	// ---- Small helpers for building the page. Text always goes in as text, never as HTML. ----

	function el(tag, attributes = {}, ...children) {
		const element = document.createElement(tag);
		for (const [name, value] of Object.entries(attributes)) {
			if (name.startsWith('on')) element.addEventListener(name.slice(2), value);
			else if (name in element && typeof value !== 'string') element[name] = value;
			else element.setAttribute(name, value);
		}
		element.append(...children.filter((child) => child !== null && child !== undefined));
		return element;
	}

	let messageTimer;
	function say(text, bad = false) {
		messageBox.textContent = text;
		messageBox.className = bad ? 'bad' : '';
		clearTimeout(messageTimer);
		messageTimer = setTimeout(() => { messageBox.textContent = ''; }, 6000);
	}

	// Runs a button's work once at a time, and shows what went wrong.
	function button(text, work, className = 'button small') {
		const element = el('button', { type: 'button', class: className }, text);
		element.addEventListener('click', async () => {
			element.disabled = true;
			try { await work(); } catch (error) { say(error.message, true); }
			element.disabled = false;
		});
		return element;
	}

	const box = (...children) => el('section', { class: 'box' }, ...children);
	const heading = (title, text) => el('header', {}, el('h2', {}, title), text ? el('p', {}, text) : null);
	const capital = (text) => text.charAt(0).toUpperCase() + text.slice(1);

	function choices(options, selected, attributes = {}) {
		const select = el('select', attributes, ...options.map(([value, label]) => el('option', { value }, label)));
		select.value = selected;
		return select;
	}

	const labelled = (label, input) => el('label', { class: 'field' }, el('span', {}, label), input);

	// Builds a form from a list of fields and gives save() the values as an object.
	function buildForm(fields, record, saveLabel, save) {
		const inputs = {};
		const rows = fields.map((field) => {
			const value = record[field.name] ?? field.start ?? '';
			let input;
			if (field.type === 'checkbox') {
				input = el('input', { type: 'checkbox', checked: Boolean(value) });
				inputs[field.name] = () => input.checked;
				return el('label', { class: 'check' }, input, field.label);
			}
			if (field.type === 'select') input = choices(field.options, value, { name: field.name });
			else if (field.type === 'textarea') input = el('textarea', { name: field.name, rows: field.rows || 4 });
			else input = el('input', { type: field.type || 'text', name: field.name });
			if (field.type !== 'select') input.value = value;
			if (field.max) input.maxLength = field.max;
			if (field.required) input.required = true;
			if (field.min !== undefined) input.min = field.min;
			inputs[field.name] = () => field.type === 'number' ? Number(input.value) : input.value.trim();
			return labelled(field.label, input);
		});
		const submit = el('button', { type: 'submit', class: 'button primary small' }, saveLabel);
		const form = el('form', {}, ...rows, submit);
		form.addEventListener('submit', async (event) => {
			event.preventDefault();
			submit.disabled = true;
			try { await save(Object.fromEntries(Object.entries(inputs).map(([name, read]) => [name, read()]))); } catch (error) { say(error.message, true); }
			submit.disabled = false;
		});
		return form;
	}

	const confirmed = (question) => window.confirm(question);

	function download(name, rows) {
		// A cell that starts with = + - or @ would run as a formula in Excel, so it gets a quote in front.
		const cell = (value) => {
			const text = String(value ?? '');
			return `"${(/^[=+\-@\t\r]/.test(text) ? `'${text}` : text).replaceAll('"', '""')}"`;
		};
		const columns = Object.keys(rows[0]);
		const lines = [columns.map(cell), ...rows.map((row) => columns.map((column) => cell(row[column])))];
		const link = el('a', { href: URL.createObjectURL(new Blob(['\ufeff' + lines.map((line) => line.join(',')).join('\r\n')], { type: 'text/csv' })), download: name });
		link.click();
		setTimeout(() => URL.revokeObjectURL(link.href), 1000);
	}

	// ---- Screens ----

	async function dashboard() {
		const rank = RANKS[profile.role];
		const [checklist, enquiries, jobs] = await Promise.all([
			data.list('checklist_items'),
			rank >= 2 ? data.list('enquiries', '&status=eq.new') : [],
			rank >= 2 ? data.list('job_applications', '&status=eq.new') : []
		]);
		const done = checklist.filter((item) => item.status === 'done').length;
		const tile = (href, number, text) => el('a', { class: 'tile', href }, el('strong', {}, String(number)), text);
		const next = checklist.filter((item) => item.status !== 'done').sort((a, b) => a.sort_order - b.sort_order).slice(0, 3);
		return [
			heading('Dashboard', `Signed in as ${ROLE_NAMES[profile.role]}.`),
			el('div', { class: 'tiles' },
				rank >= 2 ? tile('#enquiries', enquiries.length, 'new admission enquiries') : null,
				rank >= 2 ? tile('#jobs', jobs.length, 'new job applications') : null,
				tile('#checklist', `${done} of ${checklist.length}`, 'checklist items done')),
			box(el('h3', {}, 'Next on the checklist'), ...(next.length
				? next.map((item) => el('p', {}, el('b', {}, item.title), ` (${item.status})`))
				: [el('p', {}, 'Everything on the checklist is done.')]))
		];
	}

	// Enquiries and job applications work the same way: a filter, a list, a status and a note.
	function inbox({ table, title, intro, statuses, describe, fileName, empty }) {
		return async function () {
			let records = await data.list(table, '&order=created_at.desc&limit=1000');
			const list = el('div');
			const filter = choices([['', 'All'], ...statuses.map((status) => [status, capital(status)])], '', { 'aria-label': 'Show' });

			function show() {
				const shown = records.filter((record) => !filter.value || record.status === filter.value);
				list.replaceChildren(...(shown.length ? shown.map(row) : [el('p', {}, records.length ? 'Nothing has this status.' : empty)]));
			}

			function row(record) {
				const status = choices(statuses.map((name) => [name, capital(name)]), record.status);
				const note = el('input', { type: 'text', value: record.note, maxlength: '1000' });
				const digits = record.phone.replace(/\D/g, '');
				return el('article', { class: 'record' },
					...describe(record),
					el('p', {}, el('a', { href: `tel:${record.phone.replace(/[^\d+]/g, '')}` }, record.phone), ' · ',
						el('a', { href: `https://wa.me/${digits.length === 10 ? `91${digits}` : digits}`, target: '_blank', rel: 'noopener' }, 'WhatsApp'),
						` · ${SchoolModel.longDate(record.created_at)}`),
					el('div', { class: 'controls' }, labelled('Status', status), labelled('Note', note),
						button('Save', async () => {
							const changes = { status: status.value, note: note.value.trim() };
							await data.change(table, 'id', record.id, changes);
							Object.assign(record, changes);
							say('Saved.');
						}, 'button primary small'),
						button('Delete', async () => {
							if (!confirmed('Delete this for good?')) return;
							await data.remove(table, 'id', record.id);
							records = records.filter((other) => other !== record);
							show();
						}, 'button alt small')));
			}

			filter.addEventListener('change', show);
			show();
			return [
				heading(title, intro),
				box(el('div', { class: 'controls' }, labelled('Show', filter),
					button('Download for Excel', async () => {
						if (records.length) download(fileName, records);
						else say('There is nothing to download yet.');
					})), el('hr'), list)
			];
		};
	}

	const enquiries = inbox({
		table: 'enquiries', title: 'Admission Enquiries', intro: 'Sent by parents from the school website.', fileName: 'enquiries.csv',
		statuses: ['new', 'contacted', 'visited', 'admitted', 'closed'], empty: 'No enquiries yet. They appear here when a parent sends the admission form.',
		describe: (record) => [
			el('h4', {}, record.child_name, el('span', { class: 'tag' }, record.class_name)),
			el('p', {}, `Parent: ${record.parent_name}`)
		]
	});

	const jobs = inbox({
		table: 'job_applications', title: 'Job Applications', intro: 'Sent from the Careers page of the school website.', fileName: 'job-applications.csv',
		statuses: ['new', 'interview', 'hired', 'closed'], empty: 'No applications yet. They appear here when someone sends the Careers form.',
		describe: (record) => [
			el('h4', {}, record.full_name, el('span', { class: 'tag' }, record.job_role)),
			record.experience ? el('p', { class: 'keep-lines' }, record.experience) : null
		]
	});

	// Notices, staff profiles and the checklist work the same way: a list, and a form to add or edit.
	function records({ table, order, title, intro, addLabel, empty, fields, describe, editRank = 2, beforeSave, beforeRemove }) {
		return async function () {
			const canEdit = RANKS[profile.role] >= editRank;
			const place = el('div');

			async function showList() {
				const rows = await data.list(table, `&order=${order}`);
				place.replaceChildren(box(
					canEdit ? button(addLabel, async () => edit({}), 'button primary small') : null,
					canEdit ? el('hr') : null,
					...(rows.length ? rows.map((record) => el('article', { class: 'record' }, ...describe(record),
						canEdit ? el('div', { class: 'controls' },
							button('Edit', async () => edit(record)),
							button('Delete', async () => {
								if (!confirmed('Delete this for good?')) return;
								await data.remove(table, 'id', record.id);
								if (beforeRemove) await beforeRemove(record);
								await showList();
							}, 'button alt small')) : null)) : [el('p', {}, empty)])));
			}

			function edit(record) {
				const file = beforeSave ? el('input', { type: 'file', accept: 'image/*' }) : null;
				const form = buildForm(fields, record, 'Save', async (values) => {
					if (beforeSave) Object.assign(values, await beforeSave(record, file.files[0]));
					if (record.id) await data.change(table, 'id', record.id, values);
					else await data.add(table, values);
					say('Saved.');
					await showList();
				});
				if (file) form.lastChild.before(labelled(record.photo_path ? 'New photo (leave empty to keep the old one)' : 'Photo', file));
				form.append(' ', button('Cancel', showList, 'button alt small'));
				place.replaceChildren(box(form));
			}

			await showList();
			return [heading(title, intro), place];
		};
	}

	const published = { name: 'is_published', label: 'Show on the school website', type: 'checkbox', start: false };
	const hiddenTag = (record) => record.is_published ? null : el('span', { class: 'tag' }, 'Hidden');

	const notices = records({
		table: 'notices', order: 'notice_date.desc,id.desc', title: 'Notices', intro: 'Shown on the Notices page of the school website.',
		addLabel: 'Add Notice', empty: 'No notices yet.',
		fields: [
			{ name: 'title', label: 'Title', max: 150, required: true },
			{ name: 'body', label: 'Text', type: 'textarea', max: 3000, required: true },
			{ name: 'kind', label: 'Kind', type: 'select', start: 'info', options: [['info', 'News'], ['event', 'Event'], ['urgent', 'Urgent']] },
			{ name: 'notice_date', label: 'Date', type: 'date', required: true, start: new Date().toLocaleDateString('en-CA') },
			published
		],
		describe: (record) => [
			el('h4', {}, record.title, hiddenTag(record)),
			el('p', {}, SchoolModel.longDate(`${record.notice_date}T00:00:00`)),
			el('p', { class: 'keep-lines' }, record.body)
		]
	});

	// Makes a square photo of 480 pixels, so parents on slow phones do not download a huge file.
	async function smallPhoto(file) {
		let picture;
		try { picture = await createImageBitmap(file); } catch { throw new Error('This picture could not be opened. Try a JPG or PNG photo.'); }
		const side = Math.min(picture.width, picture.height);
		const canvas = el('canvas', { width: 480, height: 480 });
		canvas.getContext('2d').drawImage(picture, (picture.width - side) / 2, (picture.height - side) / 2, side, side, 0, 0, 480, 480);
		return new Promise((resolve) => { canvas.toBlob(resolve, 'image/jpeg', 0.8); });
	}

	const staff = records({
		table: 'staff_members', order: 'sort_order,id', title: 'Staff Profiles', intro: 'Parents see these on the Our Staff page. Ask each person before you publish their name and photo.',
		addLabel: 'Add Person', empty: 'No profiles yet. Add the first person when they join.',
		fields: [
			{ name: 'full_name', label: 'Name', max: 100, required: true },
			{ name: 'job_title', label: 'Job, such as Nursery Teacher', max: 100, required: true },
			{ name: 'qualification', label: 'Qualification', max: 200 },
			{ name: 'experience', label: 'Experience', max: 200 },
			{ name: 'about', label: 'A few lines for parents', type: 'textarea', max: 1000 },
			{ name: 'sort_order', label: 'Position in the list (1 comes first)', type: 'number', start: 100, min: 0, required: true },
			published
		],
		describe: (record) => [
			el('h4', {}, record.full_name, hiddenTag(record)),
			el('p', {}, [record.job_title, record.qualification, record.experience].filter(Boolean).join(' · ')),
			el('p', {}, record.photo_path ? 'Has a photo' : 'No photo')
		],
		async beforeSave(record, file) {
			if (!file) return {};
			const path = `${crypto.randomUUID()}.jpg`;
			await data.addPhoto(path, await smallPhoto(file));
			if (record.photo_path) await data.removePhoto(record.photo_path).catch(() => {});
			return { photo_path: path };
		},
		async beforeRemove(record) {
			if (record.photo_path) await data.removePhoto(record.photo_path);
		}
	});

	const checklist = records({
		table: 'checklist_items', order: 'sort_order,id', title: 'Checklist', intro: 'Finish one phase before starting the next.',
		addLabel: 'Add Item', empty: 'The checklist is empty.',
		fields: [
			{ name: 'phase', label: 'Phase', max: 50, required: true },
			{ name: 'title', label: 'What to do', max: 150, required: true },
			{ name: 'instructions', label: 'Details', type: 'textarea', max: 1000 },
			{ name: 'status', label: 'Status', type: 'select', start: 'pending', options: [['pending', 'Pending'], ['in progress', 'In progress'], ['done', 'Done']] },
			{ name: 'sort_order', label: 'Position in the list', type: 'number', start: 100, min: 0, required: true }
		],
		describe: (record) => [
			el('h4', {}, `${record.phase}: ${record.title}`, el('span', { class: 'tag' }, capital(record.status))),
			record.instructions ? el('p', { class: 'keep-lines' }, record.instructions) : null
		]
	});

	async function documents() {
		const files = await data.list('documents', '&order=sort_order');
		const place = el('div');
		const canEdit = RANKS[profile.role] >= 3;

		function show(file) {
			const body = el('div', { class: 'document' });
			body.innerHTML = DOMPurify.sanitize(marked.parse(file.body));
			body.querySelectorAll('table').forEach((table) => table.classList.add('alt'));
			place.replaceChildren(box(el('h2', {}, file.title), body, canEdit ? button('Edit', async () => edit(file)) : null));
		}

		function edit(file) {
			const form = buildForm([
				{ name: 'title', label: 'Title', max: 100, required: true },
				{ name: 'body', label: 'Text. ## makes a heading and **bold** makes bold.', type: 'textarea', rows: 20, max: 50000 }
			], file, 'Save', async (values) => {
				await data.change('documents', 'slug', file.slug, values);
				Object.assign(file, values);
				say('Saved.');
				show(file);
			});
			form.append(' ', button('Cancel', async () => show(file), 'button alt small'));
			place.replaceChildren(box(form));
		}

		if (!files.length) return [heading('Documents'), box(el('p', {}, 'There are no documents for your role.'))];
		show(files[0]);
		return [
			heading('Documents', 'You see the ones meant for your role.'),
			files.length > 1 ? el('p', {}, ...files.flatMap((file) => [button(file.title, async () => show(file)), ' '])) : null,
			place
		];
	}

	const PLAN = [
		['One-time setup (₹)', [['civil', 'Building work and washrooms'], ['furn', 'Furniture and play equipment'], ['deposit', 'Lease deposit'], ['legal', 'Legal and marketing']]],
		['Every month (₹)', [['rent', 'Rent'], ['teacher-sal', 'Pay for one teacher'], ['ayah-sal', 'Pay for one ayah'], ['utils', 'Electricity, water and other costs']]],
		['Fees and children', [['fee', 'Yearly fee for one child (₹)'], ['students', 'Children expected in year 1']]],
		['Days until opening', [['time-legal', 'Legal work'], ['time-infra', 'Building work'], ['time-ops', 'Hiring and setup']]]
	];

	async function simulator() {
		const saved = await data.list('plan_figures');
		const plan = Object.fromEntries(saved.map((row) => [row.key, Number(row.value)]));
		const results = el('div', { class: 'tiles', 'aria-live': 'polite' });

		function calculate() {
			const result = SchoolModel.calculatePlan(plan);
			const tile = (value, text, bad) => el('div', { class: bad ? 'tile bad' : 'tile' }, el('strong', {}, value), text);
			const loss = result.yearResult < 0;
			results.replaceChildren(
				tile(SchoolModel.rupees(result.setup), 'needed once, for setup'),
				tile(SchoolModel.rupees(result.monthly), 'spent every month'),
				tile(SchoolModel.rupees(result.fees), 'from fees in year 1'),
				tile(SchoolModel.rupees(Math.abs(result.yearResult)), loss ? 'short in year 1' : 'left over in year 1', loss),
				tile(result.breakEven ? `${result.breakEven} children` : 'Not reachable', 'needed to break even'),
				tile(SchoolModel.longDate(result.opening), `opening date, in ${result.days} days`));
		}

		const groups = PLAN.map(([title, fields]) => box(el('h3', {}, title), el('div', { class: 'controls' }, ...fields.map(([key, label]) => {
			const input = el('input', { type: 'number', min: '0', name: key });
			input.value = plan[key];
			input.addEventListener('input', () => { plan[key] = Math.max(0, Number(input.value) || 0); calculate(); });
			return labelled(label, input);
		}))));
		calculate();
		return [
			heading('Simulator', 'Change a figure to see what it does. Each class of 20 children needs one teacher and one ayah.'),
			results, ...groups,
			button('Save These Figures', async () => {
				await Promise.all(saved.filter((row) => Number(row.value) !== plan[row.key]).map(async (row) => {
					await data.change('plan_figures', 'key', row.key, { value: plan[row.key] });
					row.value = plan[row.key];
				}));
				say('Saved for everyone who can see this page.');
			}, 'button primary')
		];
	}

	async function coPilot() {
		// The screen has to be on the page before the script looks for its buttons.
		setTimeout(() => window.startCoPilot());
		return [heading('AI Co-Pilot', 'Drafts vendor messages, interview questions and answers to legal questions.'), document.getElementById('co-pilot').content.cloneNode(true)];
	}

	async function settings() {
		const rows = Object.fromEntries((await data.list('settings')).map((row) => [row.key, row.value]));
		return [
			heading('Settings', 'Shown on the school website. Leave one empty to hide it.'),
			box(buildForm([
				{ name: 'whatsapp', label: 'WhatsApp number with country code, such as 919876543210', type: 'tel', max: 20 }
			], rows, 'Save', async (values) => {
				values.whatsapp = values.whatsapp.replace(/\D/g, '');
				if (values.whatsapp && values.whatsapp.length < 11) throw new Error('Add the country code to the WhatsApp number, such as 91 for India.');
				await Promise.all(Object.entries(values).filter(([key, value]) => value !== rows[key]).map(([key, value]) => data.change('settings', 'key', key, { value })));
				Object.assign(rows, values);
				say('Saved. The school website shows it now.');
			}))
		];
	}

	async function people() {
		const profiles = await data.list('profiles', '&order=created_at');
		return [
			heading('People', 'Who can sign in here, and what they can see.'),
			box(...profiles.map((record) => {
				const name = el('input', { type: 'text', value: record.full_name, maxlength: '100' });
				const role = choices([['', 'No access'], ...Object.entries(ROLE_NAMES)], record.role || '');
				return el('article', { class: 'record' }, el('h4', {}, record.email),
					el('div', { class: 'controls' }, labelled('Name', name), labelled('Role', role), button('Save', async () => {
						await data.change('profiles', 'id', record.id, { full_name: name.value.trim(), role: role.value || null });
						say('Saved.');
					}, 'button primary small')));
			})),
			box(el('h3', {}, 'What each role can do'), el('ul', {},
				el('li', {}, 'Staff: see the checklist and the playbook, and use the AI Co-Pilot.'),
				el('li', {}, 'Principal: also manage enquiries, job applications, notices, staff profiles, the checklist and settings.'),
				el('li', {}, 'CEO: also see and change finances and the simulator, and edit documents.'),
				el('li', {}, 'Admin: everything, and give people their role.')))
		];
	}

	async function account() {
		return [heading('My Account', profile.email), box(passwordForm()), button('Sign Out', signOut, 'button alt')];
	}

	const SCREENS = [
		{ id: 'dashboard', title: 'Dashboard', rank: 1, show: dashboard },
		{ id: 'enquiries', title: 'Enquiries', rank: 2, show: enquiries },
		{ id: 'jobs', title: 'Job Applications', rank: 2, show: jobs },
		{ id: 'notices', title: 'Notices', rank: 2, show: notices },
		{ id: 'staff', title: 'Staff Profiles', rank: 2, show: staff },
		{ id: 'checklist', title: 'Checklist', rank: 1, show: checklist },
		{ id: 'documents', title: 'Documents', rank: 1, show: documents },
		{ id: 'simulator', title: 'Simulator', rank: 3, show: simulator },
		{ id: 'co-pilot', title: 'AI Co-Pilot', rank: 1, show: coPilot },
		{ id: 'settings', title: 'Settings', rank: 2, show: settings },
		{ id: 'people', title: 'People', rank: 4, show: people },
		{ id: 'account', title: 'My Account', rank: 1, show: account }
	];

	// ---- Signing in ----

	function signInScreen() {
		menu.replaceChildren();
		person.textContent = '';
		const email = el('input', { type: 'email', required: true, autocomplete: 'username' });
		const password = el('input', { type: 'password', required: true, autocomplete: 'current-password' });
		const submit = el('button', { type: 'submit', class: 'button primary fit' }, 'Sign In');
		const form = el('form', {}, labelled('Email', email), labelled('Password', password), submit);
		form.addEventListener('submit', async (event) => {
			event.preventDefault();
			submit.disabled = true;
			const { error } = await auth.signInWithPassword({ email: email.value.trim(), password: password.value });
			submit.disabled = false;
			if (error) say(error.message === 'Invalid login credentials' ? 'The email or password is wrong.' : error.message, true);
			else await start();
		});
		view.replaceChildren(el('div', { class: 'narrow' }, heading('Staff Sign In'), box(form,
			el('p', {}, button('Forgot password?', async () => {
				if (!email.reportValidity()) return;
				const { error } = await auth.resetPasswordForEmail(email.value.trim(), { redirectTo: location.origin + location.pathname });
				if (error) throw error;
				say('If this email has an account, a link to set a new password is on its way.');
			}, 'button alt small'))),
			el('p', {}, 'No account? Ask the school admin to invite you.')));
	}

	function passwordForm(done) {
		const password = el('input', { type: 'password', minlength: '10', required: true, autocomplete: 'new-password' });
		const form = el('form', {}, labelled('New password, at least 10 characters', password), el('button', { type: 'submit', class: 'button primary small' }, 'Save Password'));
		form.addEventListener('submit', async (event) => {
			event.preventDefault();
			const { error } = await auth.updateUser({ password: password.value });
			if (error) {
				say(error.message, true);
				return;
			}
			password.value = '';
			say('Your new password is saved.');
			if (done) await done();
		});
		return form;
	}

	async function signOut() {
		await auth.signOut({ scope: 'local' });
		profile = null;
		location.hash = '';
		signInScreen();
	}

	let latest = 0;
	async function showScreen() {
		if (!profile?.role) return;
		const allowed = SCREENS.filter((screen) => RANKS[profile.role] >= screen.rank);
		const screen = allowed.find(({ id }) => `#${id}` === location.hash) || allowed[0];
		menu.replaceChildren(...allowed.map(({ id, title }) => el('a', { href: `#${id}`, ...(id === screen.id ? { 'aria-current': 'page' } : {}) }, title)));

		// Someone can open another screen before this one has loaded. Only the latest is shown.
		const turn = ++latest;
		view.replaceChildren(el('div', { 'aria-busy': 'true' }, ...[1, 2, 3, 4].map(() => el('div', { class: 'skeleton-line' }))));
		let content;
		try {
			content = await screen.show();
		} catch (error) {
			content = [heading(screen.title), box(el('p', {}, error.message), button('Try Again', showScreen))];
		}
		if (turn === latest) view.replaceChildren(...content.filter(Boolean));
	}

	async function start() {
		const { data: { session } } = await auth.getSession();
		if (!session) {
			signInScreen();
			return;
		}
		try {
			[profile] = await data.list('profiles', `&id=eq.${session.user.id}`);
		} catch (error) {
			view.replaceChildren(box(el('p', {}, error.message), button('Try Again', start), ' ', button('Sign Out', signOut, 'button alt small')));
			return;
		}
		person.textContent = profile ? profile.full_name || profile.email : '';
		if (!profile?.role) {
			view.replaceChildren(el('div', { class: 'narrow' }, heading('Almost there'), box(
				el('p', {}, 'You are signed in, but you have no role yet. Ask the school admin to give you one on the People page.'),
				button('Try Again', start), ' ', button('Sign Out', signOut, 'button alt small'))));
			return;
		}
		await showScreen();
	}

	if (!SchoolModel.isConnected()) {
		view.replaceChildren(el('div', { class: 'narrow' }, heading('Not connected yet'), box(el('p', {}, 'The school database is not connected. Fill in shared/assets/js/config.js first.'))));
		return;
	}

	// Links in invitation and password emails open this page with the reason in the address.
	const fromEmail = /type=(invite|recovery)|error_code=/.test(location.hash);
	const { url, key } = window.SCHOOL_DATABASE;
	auth = supabase.createClient(url, key).auth;
	data = SchoolModel.connect({ url, key }, async () => (await auth.getSession()).data.session?.access_token);

	window.addEventListener('hashchange', showScreen);
	(async function () {
		const { data: { session } } = await auth.getSession();
		if (fromEmail && session) {
			history.replaceState(null, '', location.pathname);
			view.replaceChildren(el('div', { class: 'narrow' }, heading('Choose your password'), box(passwordForm(start))));
			return;
		}
		if (fromEmail) say('This link has expired. Ask for a new one.', true);
		await start();
	})();
})();
