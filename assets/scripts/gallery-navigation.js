const previous = document.querySelector('[aria-label="Previous image"]');
const next = document.querySelector('[aria-label="Next image"]');
const back = document.querySelector('[aria-label="Back to gallery"]');

document.addEventListener('keydown', (event) => {
	if (event.target.matches('input, textarea, select')) {
		return;
	}

	if (event.key === 'ArrowLeft' && previous) {
		previous.click();
	}

	if (event.key === 'ArrowRight' && next) {
		next.click();
	}

	if (event.key === 'Escape' && back) {
		back.click();
	}
});
