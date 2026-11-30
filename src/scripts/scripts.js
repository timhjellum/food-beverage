/* ============================================================
   FOOD & BEVERAGE — page scripts
   1. Brand tabs: arrow keys, Home/End, and #brand deep links
      (#boston-market, #old-chicago, #rock-bottom, #red-robin).
      The section's data-brand swaps the accent colour.
   2. Boston Market compare slider: drag, click, or arrow keys.
   ============================================================ */

function initTabs() {
	const section = document.querySelector('.brands');
	if (!section) return;
	const tabs = [...section.querySelectorAll('[role="tab"]')];
	const panels = tabs.map((tab) => document.getElementById(tab.getAttribute('aria-controls')));

	const select = (index, focus) => {
		tabs.forEach((tab, i) => {
			const on = i === index;
			tab.setAttribute('aria-selected', String(on));
			tab.tabIndex = on ? 0 : -1;
			panels.at(i).hidden = !on;
		});
		section.dataset.brand = tabs.at(index).dataset.brand;
		if (focus) tabs.at(index).focus();
	};

	tabs.forEach((tab, i) => {
		tab.addEventListener('click', () => {
			select(i, false);
			history.replaceState(null, '', `#${tab.dataset.brand}`);
		});
		tab.addEventListener('keydown', (e) => {
			const last = tabs.length - 1;
			const next = { ArrowRight: i === last ? 0 : i + 1, ArrowLeft: i === 0 ? last : i - 1, Home: 0, End: last }[e.key];
			if (next === undefined) return;
			e.preventDefault();
			select(next, true);
		});
	});

	// Deep links from the old case-study URLs land on their brand.
	const fromHash = () => {
		const i = tabs.findIndex((tab) => `#${tab.dataset.brand}` === location.hash);
		if (i < 0) return;
		select(i, false);
		section.scrollIntoView({ block: 'start' });
	};
	fromHash();
	window.addEventListener('hashchange', fromHash);
}

function initCompare() {
	const media = document.getElementById('bmCompare');
	if (!media) return;
	const after = media.querySelector('.compare__after');
	const handle = media.querySelector('.compare__handle');
	let dragging = false;

	const setPct = (pct) => {
		const p = Math.max(0, Math.min(100, pct));
		after.style.clipPath = `inset(0 0 0 ${p}%)`;
		handle.style.left = `${p}%`;
		media.setAttribute('aria-valuenow', String(Math.round(p)));
	};
	const pctFromEvent = (e) => {
		const rect = media.getBoundingClientRect();
		return ((e.clientX - rect.left) / rect.width) * 100;
	};

	media.addEventListener('pointerdown', (e) => {
		dragging = true;
		setPct(pctFromEvent(e));
		if (media.setPointerCapture && e.pointerId != null) media.setPointerCapture(e.pointerId);
	});
	media.addEventListener('pointermove', (e) => dragging && setPct(pctFromEvent(e)));
	media.addEventListener('pointerup', () => (dragging = false));
	media.addEventListener('pointercancel', () => (dragging = false));
	media.addEventListener('keydown', (e) => {
		const now = parseFloat(media.getAttribute('aria-valuenow')) || 50;
		const step = { ArrowLeft: -5, ArrowRight: 5 }[e.key];
		if (step === undefined) return;
		e.preventDefault();
		setPct(now + step);
	});

	setPct(50);
}

const init = () => {
	initTabs();
	initCompare();
};

if (document.readyState === 'loading') {
	document.addEventListener('DOMContentLoaded', init);
} else {
	init();
}
