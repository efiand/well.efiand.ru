import assert from 'node:assert/strict';
import { before, describe, test } from 'node:test';
import { loadClientModules, setupDomFixture } from '../_helpers/dom-fixture.js';

describe('Клиент/reveal-rules-on-hash', () => {
	before(async () => {
		setupDomFixture();
		await loadClientModules();
	});

	test('Показывает окно правил по хешу #privacy', async () => {
		const { revealRulesOnHash } = await import('#client/modules/functions/reveal-rules-on-hash.js');
		const { rulesElement } = await import('#client/modules/settings.js');

		rulesElement.hidden = true;
		window.location.hash = '#privacy';

		revealRulesOnHash();

		assert.strictEqual(rulesElement.hidden, false);
	});

	test('Показывает окно правил по хешу #rules', async () => {
		const { revealRulesOnHash } = await import('#client/modules/functions/reveal-rules-on-hash.js');
		const { rulesElement } = await import('#client/modules/settings.js');

		rulesElement.hidden = true;
		window.location.hash = '#rules';

		revealRulesOnHash();

		assert.strictEqual(rulesElement.hidden, false);
	});

	test('Держит окно правил скрытым для постороннего хеша', async () => {
		const { revealRulesOnHash } = await import('#client/modules/functions/reveal-rules-on-hash.js');
		const { rulesElement } = await import('#client/modules/settings.js');

		rulesElement.hidden = true;
		window.location.hash = '#donor-top';

		revealRulesOnHash();

		assert.strictEqual(rulesElement.hidden, true);
	});
});
