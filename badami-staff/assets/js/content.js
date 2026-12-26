// The parts of a school page that an admin can change. In the HTML each one is marked with
// data-edit="page.name" and data-label="what it is". The school website uses write() to show a change,
// and the staff website uses read() to fill in its editor, so both agree on how a value looks:
//   text   line breaks are kept and **words** are bold
//   ul     one point on each line
//   tbody  one row on each line, with | between the columns
//   photo  the file name of an uploaded photo
window.SchoolContent = (function () {
	function kindOf(element) {
		if (element.tagName === 'IMG' || element.dataset.photo) return 'photo';
		if (element.tagName === 'UL') return 'list';
		if (element.tagName === 'TBODY') return 'table';
		return 'text';
	}

	const tidy = (text) => text.replace(/[ \t]*\n[ \t]*/g, '\n').trim();

	function readText(element) {
		const parts = [...element.childNodes].map((node) => {
			if (node.nodeType === Node.TEXT_NODE) return node.data.replace(/\s+/g, ' ');
			if (node.nodeName === 'BR') return '\n';
			if (node.nodeName === 'B') return `**${node.textContent.trim()}**`;
			return node.textContent;
		});
		return tidy(parts.join(''));
	}

	function read(element) {
		const kind = kindOf(element);
		if (kind === 'list') return [...element.children].map(readText).join('\n');
		if (kind === 'table') return [...element.rows].map((row) => [...row.cells].map(readText).join(' | ')).join('\n');
		return kind === 'text' ? readText(element) : '';
	}

	// Builds the page from text only, so nothing typed in the editor can run as HTML.
	function writeText(element, text) {
		element.replaceChildren(...text.split('\n').flatMap((line, index) => {
			const parts = line.split(/\*\*(.+?)\*\*/).map((part, position) => {
				if (position % 2 === 0) return part;
				const bold = document.createElement('b');
				bold.textContent = part;
				return bold;
			});
			return index ? [document.createElement('br'), ...parts] : parts;
		}));
		return element;
	}

	const make = (tag, text) => writeText(document.createElement(tag), text);

	function write(element, value, { alt = '', photoUrl } = {}) {
		const kind = kindOf(element);
		const lines = value.split('\n').map((line) => line.trim()).filter(Boolean);
		if (kind === 'list') {
			element.replaceChildren(...lines.map((line) => make('li', line)));
		} else if (kind === 'table') {
			element.replaceChildren(...lines.map((line) => {
				const row = document.createElement('tr');
				row.append(...line.split('|').map((cell) => make('td', cell.trim())));
				return row;
			}));
		} else if (kind === 'text') {
			writeText(element, value);
		} else if (element.tagName === 'IMG') {
			element.src = photoUrl(value);
			element.alt = alt;
		} else {
			element.style.backgroundImage = `url("assets/css/images/overlay.png"), url("${photoUrl(value)}")`;
		}
	}

	return { kindOf, read, write };
})();
