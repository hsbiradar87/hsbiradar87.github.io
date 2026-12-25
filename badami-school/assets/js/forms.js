// The admission and job forms. They are saved in the school database. Without a database, or if it
// cannot be reached, the form goes to its Formspree address instead.
(function () {
	const TABLES = {
		enquiry: {
			table: 'enquiries',
			fields: { parent_name: 'Parent Name', phone: 'Phone Number', child_name: 'Child Name', class_name: 'Class Required' },
			thanks: 'Thank you! Your child is on the waitlist. We will contact you on the number you gave.'
		},
		job: {
			table: 'job_applications',
			fields: { full_name: 'Applicant Name', phone: 'Phone Number', job_role: 'Applying For', experience: 'Experience' },
			thanks: 'Thank you! We have your application and will call you about an interview.'
		}
	};

	const connected = SchoolModel.isConnected();
	if (connected) window.showContactDetails({ enquiryForm: 'database', careersForm: 'database' });

	document.querySelectorAll('form[data-form]').forEach((form) => {
		const { table, fields, thanks } = TABLES[form.dataset.form];
		const button = form.querySelector('input[type="submit"]');
		const label = button.value;
		const status = document.createElement('p');
		status.setAttribute('role', 'status');
		form.append(status);

		// Stops a double tap on a slow connection from sending the same form twice.
		function setSending(sending) {
			if (sending) form.dataset.sending = 'true';
			else delete form.dataset.sending;
			button.value = sending ? 'Sending...' : label;
		}

		// Coming back with the browser's Back button restores the page as it was left.
		window.addEventListener('pageshow', () => setSending(false));

		form.addEventListener('submit', async (event) => {
			if (form.dataset.sending) {
				event.preventDefault();
				return;
			}
			setSending(true);
			if (!connected) return;

			event.preventDefault();
			const data = new FormData(form);
			const values = Object.fromEntries(Object.entries(fields).map(([column, name]) => [column, (data.get(name) || '').trim()]));
			try {
				// Bots fill in the hidden field. They are told it worked, and nothing is saved.
				if (!data.get('_gotcha')) await SchoolModel.connect(window.SCHOOL_DATABASE).add(table, values);
				status.textContent = thanks;
				form.replaceChildren(status);
				status.scrollIntoView({ block: 'center' });
			} catch (error) {
				const refused = error.status >= 400 && error.status < 500 && error.status !== 401 && error.status !== 404;
				if (!refused && form.action.startsWith('https://formspree.io/')) {
					form.submit();
					return;
				}
				status.textContent = error.code === 'P0001' || !refused ? error.message : 'Please check your answers, such as the phone number, and try again.';
				setSending(false);
			}
		});
	});
})();
