import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { TABLE_TEMPLATE } from '#common/templates/table.js';

describe('Шаблоны/Стол', () => {
	test('Держит угловые зоны сброса с правилом приёма any-13', () => {
		assert.match(TABLE_TEMPLATE, /card--corner-top-left/);
		assert.match(TABLE_TEMPLATE, /card--corner-top-right/);
		assert.match(TABLE_TEMPLATE, /card--corner-bottom-left/);
		assert.match(TABLE_TEMPLATE, /card--corner-bottom-right/);
		assert.match(TABLE_TEMPLATE, /data-accept="any-13"/g);
	});

	test('Держит центральный слот и колоды-доноры или приёмники', () => {
		assert.match(TABLE_TEMPLATE, /card--central/);
		assert.match(TABLE_TEMPLATE, /data-accept="any-1"/);
		assert.match(TABLE_TEMPLATE, /card--donor-top/);
		assert.match(TABLE_TEMPLATE, /card--acceptor-top/);
	});

	test('Держит пять рабочих слотов и управляющие кнопки', () => {
		assert.match(TABLE_TEMPLATE, /card--work-1/);
		assert.match(TABLE_TEMPLATE, /card--work-5/);
		assert.match(TABLE_TEMPLATE, /card--reload/);
		assert.match(TABLE_TEMPLATE, /table__rules-opener/);
	});
});
