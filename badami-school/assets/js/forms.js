// Stops a double tap on a slow connection from sending the same application twice.
(function () {
	const forms = document.querySelectorAll('form[action^="https://formspree.io/"]');

	forms.forEach(function (form) {
		const button = form.querySelector('input[type="submit"]');
		const label = button.value;

		form.addEventListener('submit', function (event) {
			if (form.dataset.sending) {
				event.preventDefault();
				return;
			}
			form.dataset.sending = 'true';
			button.value = 'Sending...';
		});

		// Coming back with the browser's Back button restores the page as it was left.
		window.addEventListener('pageshow', function () {
			delete form.dataset.sending;
			button.value = label;
		});
	});
})();
