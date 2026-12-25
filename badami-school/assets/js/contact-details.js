// The school's contact details, kept in this one place.
// Anything left empty stays hidden on the pages, so visitors never meet a dead button.
(function () {
	const details = {
		whatsapp: '',     // Country code and number, digits only, e.g. '919876543210'
		careersForm: '',  // Formspree address, e.g. 'https://formspree.io/f/abcdwxyz'
		sponsorEmail: ''  // e.g. 'name@school.org'
	};

	function fill(name, element) {
		if (name === 'careersForm' && element.matches('form')) element.action = details.careersForm;

		const link = element.querySelector('a');
		if (!link) return;
		if (name === 'whatsapp') link.href = `https://wa.me/${details.whatsapp}${link.dataset.text ? `?text=${link.dataset.text}` : ''}`;
		if (name === 'sponsorEmail') link.href = `mailto:${details.sponsorEmail}`;
	}

	for (const name of Object.keys(details)) {
		if (!details[name]) continue;
		document.querySelectorAll(`[data-contact="${name}"]`).forEach((element) => {
			fill(name, element);
			element.hidden = false;
		});
		document.querySelectorAll(`[data-contact-missing="${name}"]`).forEach((element) => { element.hidden = true; });
	}
})();
