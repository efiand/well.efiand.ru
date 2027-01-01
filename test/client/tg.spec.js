import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { setupDomFixture } from '../_helpers/dom-fixture.js';

describe('Клиент/tg', () => {
	test('Загружает скрипт Telegram при параметре запроса tg', async () => {
		setupDomFixture({ url: 'http://localhost/?tg=1' });

		await import('#client/modules/tg.js');

		const scriptElement = document.head.querySelector('script[src="https://telegram.org/js/telegram-web-app.js"]');
		assert.ok(scriptElement);
	});

	test('Не загружает скрипт Telegram без параметра запроса tg', async () => {
		setupDomFixture({ url: 'http://localhost/' });

		await import('#client/modules/tg.js');

		const scriptElement = document.head.querySelector('script[src="https://telegram.org/js/telegram-web-app.js"]');
		assert.strictEqual(scriptElement, null);
	});
});
