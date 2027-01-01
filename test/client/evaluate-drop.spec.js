import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { evaluateDrop } from '#client/modules/functions/evaluate-drop.js';

describe('Клиент/evaluate-drop', () => {
	test('Принимает туза в центральном слоте по правилу any-1', () => {
		const result = evaluateDrop({
			acceptIndex: 1,
			acceptType: 'any',
			cardIndex: 1,
			cardType: 'hearts',
			cornerSuits: [],
			isCorner: false,
		});

		assert.strictEqual(result.isAccepted, true);
		assert.strictEqual(result.newDataAccept, 'hearts-2');
	});

	test('Отвергает чужую масть в слоте-приёмнике', () => {
		const result = evaluateDrop({
			acceptIndex: 5,
			acceptType: 'clubs',
			cardIndex: 7,
			cardType: 'clubs',
			cornerSuits: [],
			isCorner: false,
		});

		assert.strictEqual(result.isAccepted, false);
	});

	test('Принимает убывающую последовательность в угловом слоте', () => {
		const result = evaluateDrop({
			acceptIndex: 13,
			acceptType: 'any',
			cardIndex: 13,
			cardType: 'spades',
			cornerSuits: [],
			isCorner: true,
		});

		assert.strictEqual(result.isAccepted, true);
		assert.strictEqual(result.newDataAccept, 'spades-12');
	});

	test('Блокирует угол для масти, которая уже собирается в другом углу', () => {
		const result = evaluateDrop({
			acceptIndex: 13,
			acceptType: 'any',
			cardIndex: 12,
			cardType: 'hearts',
			cornerSuits: ['hearts'],
			isCorner: true,
		});

		assert.strictEqual(result.isAccepted, false);
	});

	test('Замыкает угловую последовательность от туза до короля', () => {
		const result = evaluateDrop({
			acceptIndex: 1,
			acceptType: 'diamonds',
			cardIndex: 1,
			cardType: 'diamonds',
			cornerSuits: [],
			isCorner: true,
		});

		assert.strictEqual(result.isAccepted, true);
		assert.strictEqual(result.newDataAccept, 'diamonds-13');
	});
});
