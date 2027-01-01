import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { routes } from '#server/routes/index.js';

describe('Маршруты/Реестр', () => {
	test('Регистрирует все публичные маршруты', () => {
		assert.ok(routes['/']?.GET);
		assert.ok(routes['/404.html']?.GET);
		assert.ok(routes['/sitemap.xml']?.GET);
	});
});
