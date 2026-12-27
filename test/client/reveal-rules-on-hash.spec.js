import assert from 'node:assert/strict';
import { before, describe, test } from 'node:test';
import { loadClientModules, setupDomFixture } from '../_helpers/dom-fixture.js';

describe('Client/Reveal-rules-on-hash', () => {
	before(async () => {
		setupDomFixture();
		await loadClientModules();
	});

	test('Reveals rules modal on #privacy hash', async () => {
		const { revealRulesOnHash } = await import('#client/modules/functions/reveal-rules-on-hash.js');
		const { rulesElement } = await import('#client/modules/settings.js');

		rulesElement.hidden = true;
		window.location.hash = '#privacy';

		revealRulesOnHash();

		assert.strictEqual(rulesElement.hidden, false);
	});

	test('Reveals rules modal on #rules hash', async () => {
		const { revealRulesOnHash } = await import('#client/modules/functions/reveal-rules-on-hash.js');
		const { rulesElement } = await import('#client/modules/settings.js');

		rulesElement.hidden = true;
		window.location.hash = '#rules';

		revealRulesOnHash();

		assert.strictEqual(rulesElement.hidden, false);
	});

	test('Keeps rules modal hidden for unrelated hash', async () => {
		const { revealRulesOnHash } = await import('#client/modules/functions/reveal-rules-on-hash.js');
		const { rulesElement } = await import('#client/modules/settings.js');

		rulesElement.hidden = true;
		window.location.hash = '#donor-top';

		revealRulesOnHash();

		assert.strictEqual(rulesElement.hidden, true);
	});
});
