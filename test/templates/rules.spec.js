import '#common/configure-site.js';
import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { RULES_TEMPLATE } from '#common/templates/rules.js';

describe('Шаблоны/Правила', () => {
	test('Держит название игры и скрытое сообщение о победе', () => {
		assert.match(RULES_TEMPLATE, /Пасьянс «Колодец»/);
		assert.match(RULES_TEMPLATE, /class="rules__win" hidden/);
	});

	test('Держит кнопки перезапуска и закрытия', () => {
		assert.match(RULES_TEMPLATE, /rules__restart/);
		assert.match(RULES_TEMPLATE, /rules__closer/);
	});

	test('Держит раздел политики конфиденциальности', () => {
		assert.match(RULES_TEMPLATE, /id="privacy"/);
		assert.match(RULES_TEMPLATE, /Политика обработки персональных данных/);
		assert.match(RULES_TEMPLATE, /152-ФЗ/);
		assert.match(RULES_TEMPLATE, /cookie-баннер/);
		assert.match(RULES_TEMPLATE, /базов/i);
		assert.match(RULES_TEMPLATE, /расширен/i);
		assert.match(RULES_TEMPLATE, /карт(?:у|а) кликов и запись сессий/);
		assert.match(RULES_TEMPLATE, /data-cookie-consent-settings/);
	});
});
