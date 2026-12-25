// The school's contact details when there is no database. Once the database is connected,
// the ones saved on the staff website (Settings) are used instead.
// Anything left empty stays hidden on the pages, so visitors never meet a dead button.
(function () {
	const builtIn = {
		whatsapp: '',     // Country code and number, digits only, e.g. '919876543210'
		enquiryForm: '',  // Formspree address for admissions, e.g. 'https://formspree.io/f/abcdwxyz'
		careersForm: ''   // Formspree address for job applications
	};

	function fill(name, value, element) {
		if ((name === 'careersForm' || name === 'enquiryForm') && element.matches('form') && value.startsWith('https://')) element.action = value;

		const link = element.querySelector('a');
		if (!link) return;
		if (name === 'whatsapp') link.href = `https://wa.me/${value}${link.dataset.text ? `?text=${link.dataset.text}` : ''}`;
	}

	window.showContactDetails = function (details) {
		for (const [name, value] of Object.entries(details)) {
			if (!value) continue;
			document.querySelectorAll(`[data-contact="${name}"]`).forEach((element) => {
				fill(name, value, element);
				element.hidden = false;
			});
			document.querySelectorAll(`[data-contact-missing="${name}"]`).forEach((element) => { element.hidden = true; });
		}
	};

	window.showContactDetails(builtIn);
})();
