/* GStore Tools: búsqueda en vivo del buscador del tema GStore. */
(function () {
	'use strict';

	// Búsqueda en vivo.
	var form = document.querySelector('.gmk-search');
	if (!form || !window.GSTORE_SC) { return; }
	var input = form.querySelector('.gmk-search__input');
	var cat = form.querySelector('.gmk-search__cat');
	var box = form.querySelector('.gmk-suggest');
	if (!box) {
		box = document.createElement('div');
		box.className = 'gmk-suggest';
		box.hidden = true;
		form.appendChild(box);
	}
	var timer, last = '', active = -1;

	function esc(s) {
		return String(s).replace(/[&<>"']/g, function (c) {
			return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
		});
	}

	function render(data, q) {
		var html = '';
		data.cats.forEach(function (c) {
			html += '<a class="gmk-suggest__cat" href="' + esc(c.url) + '">' + esc(GSTORE_SC.i18n.cat) + ' <strong>' + esc(c.name) + '</strong></a>';
		});
		data.products.forEach(function (p) {
			html += '<a class="gmk-suggest__item" href="' + esc(p.url) + '">' +
				(p.img ? '<img src="' + esc(p.img) + '" alt="" loading="lazy">' : '<span></span>') +
				'<span><strong>' + esc(p.title) + '</strong><small>' + esc(p.cat) + '</small></span>' +
				'<em>' + esc(p.price) + '</em></a>';
		});
		if (!html) {
			html = '<p class="gmk-suggest__none">' + esc(GSTORE_SC.i18n.none) + '</p>';
		} else {
			html += '<button type="submit" class="gmk-suggest__all">' + esc(GSTORE_SC.i18n.all) + ' “' + esc(q) + '”</button>';
		}
		box.innerHTML = html;
		box.hidden = false;
		active = -1;
	}

	function search() {
		var q = input.value.trim();
		if (q.length < 2) { box.hidden = true; last = ''; return; }
		var key = q + '|' + cat.value;
		if (key === last) { box.hidden = false; return; }
		last = key;
		var url = GSTORE_SC.ajax + '?action=gstore_search&nonce=' + encodeURIComponent(GSTORE_SC.nonce) +
			'&lang=' + encodeURIComponent(GSTORE_SC.lang || '') + '&q=' + encodeURIComponent(q) + '&cat=' + encodeURIComponent(cat.value);
		fetch(url, { credentials: 'same-origin' })
			.then(function (r) { return r.json(); })
			.then(function (r) { if (r && r.success && key === last) { render(r.data, q); } })
			.catch(function () {});
	}

	input.addEventListener('input', function () {
		clearTimeout(timer);
		timer = setTimeout(search, 220);
	});
	input.addEventListener('focus', function () { if (box.innerHTML && input.value.trim().length > 1) { box.hidden = false; } });
	cat.addEventListener('change', function () { last = ''; search(); });
	input.addEventListener('keydown', function (e) {
		var items = box.querySelectorAll('a');
		if (box.hidden || !items.length) { return; }
		if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
			e.preventDefault();
			active = (active + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
			items.forEach(function (a, i) { a.classList.toggle('is-active', i === active); });
		} else if (e.key === 'Enter' && active > -1) {
			e.preventDefault();
			window.location.href = items[active].href;
		}
	});
	document.addEventListener('click', function (e) {
		if (!form.contains(e.target)) { box.hidden = true; }
	});
})();
