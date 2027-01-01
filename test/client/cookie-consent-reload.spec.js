import '#common/configure-site.js';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { afterEach, beforeEach, describe, test } from 'node:test';
import { initCookieConsent } from '#core/client/lib/cookie-consent/init.js';
import {
	COOKIE_CONSENT_COOKIE_NAME,
	COOKIE_CONSENT_VALUE_ACCEPTED,
	COOKIE_CONSENT_VALUE_REJECTED,
} from '#core/common/constants/cookie-consent.js';
import { setupDomFixture, teardownDomFixture } from '#core/test-helpers/dom-fixture.js';
import { renderPage } from '#server/lib/app.js';

/** @type {(html: string) => string} */
function extractCookieConsentMarkup(html) {
	const start = html.lastIndexOf('<div class="cookie-consent"');
	const scriptEnd = html.indexOf('</script>', start);

	assert.ok(start > -1, 'баннер cookie-consent отсутствует в разметке');
	assert.ok(scriptEnd > -1, 'reveal-скрипт отсутствует в разметке');

	return html.slice(start, scriptEnd + '</script>'.length);
}

/** @type {(markup: string) => Promise<void>} */
async function runRevealScript(markup) {
	// reveal-скрипт на странице внешний — берём источник из сборки `public/cookie-consent.js`
	assert.match(markup, /<script src="\/cookie-consent\.js/);

	const source = await readFile(new URL('../../public/cookie-consent.js', import.meta.url), 'utf8');

	new Function(source)();
}

describe('Клиент/cookie-consent-reload', () => {
	beforeEach(() => {
		// reveal-скрипт читает <script src="…"> из разметки, но грузить его не нужно
		setupDomFixture({
			settings: {
				disableJavaScriptFileLoading: true,
				handleDisabledFileLoadingAsSuccess: true,
			},
		});
	});

	afterEach(teardownDomFixture);

	test('повторный визит: reveal-скрипт и initCookieConsent оставляют баннер скрытым при согласии', async () => {
		const html = await renderPage({ pageTemplate: '', pathname: '/' });
		const markup = extractCookieConsentMarkup(html);

		document.body.innerHTML = markup;
		Object.defineProperty(document, 'cookie', {
			configurable: true,
			value: `other=1;${COOKIE_CONSENT_COOKIE_NAME}=${COOKIE_CONSENT_VALUE_ACCEPTED}`,
			writable: true,
		});

		await runRevealScript(markup);
		assert.ok(document.querySelector('.cookie-consent')?.hasAttribute('hidden'));

		initCookieConsent();
		await new Promise((resolve) => setTimeout(resolve, 0));

		assert.ok(document.querySelector('.cookie-consent')?.hasAttribute('hidden'));
	});

	test('повторный визит: reveal-скрипт и initCookieConsent оставляют баннер скрытым при отказе', async () => {
		const html = await renderPage({ pageTemplate: '', pathname: '/' });
		const markup = extractCookieConsentMarkup(html);

		document.body.innerHTML = markup;
		Object.defineProperty(document, 'cookie', {
			configurable: true,
			value: `${COOKIE_CONSENT_COOKIE_NAME}=${COOKIE_CONSENT_VALUE_REJECTED}`,
			writable: true,
		});

		await runRevealScript(markup);
		initCookieConsent();

		assert.ok(document.querySelector('.cookie-consent')?.hasAttribute('hidden'));
	});
});
