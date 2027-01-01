import assert from 'node:assert/strict';
import { before, describe, test } from 'node:test';
import { loadClientModules, setupDomFixture } from '../_helpers/dom-fixture.js';

/**
 * Тач-событие без конструктора `TouchEvent`: палец задаётся списком `changedTouches`
 *
 * @type {(type: string, changedTouches: { clientX: number, clientY: number }[]) => Event}
 */
function createTouchEvent(type, changedTouches) {
	const event = new window.Event(type, { bubbles: true, cancelable: true });

	return Object.assign(event, { changedTouches });
}

/** Стол с единственной доступной угловой зоной и картой, привязанной к перетаскиванию */
async function prepareCornerDrop() {
	const { bindOnDragDrop } = await import('#client/modules/functions/on-drag-drop.js');
	const { baseLeft, dropTargetOptions, tableElement } = await import('#client/modules/settings.js');
	const { state } = await import('#client/modules/state.js');

	state.cornerSuits.length = 0;
	state.numberOfAttached = 0;

	for (const target of state.dropTargets) {
		dropTargetOptions[target] = { left: 9999, top: 9999 };
	}
	dropTargetOptions['corner-top-left'] = { left: baseLeft, top: 0 };

	// Приставленные в предыдущем прогоне карты наследуют класс угла, а перетаскивание берёт
	// последний совпавший элемент — зона остаётся одна, шаблонная
	const cornerElements = tableElement.querySelectorAll('.card--corner-top-left');
	for (let index = 1; index < cornerElements.length; index++) {
		cornerElements[index].remove();
	}

	const cornerElement = /** @type {HTMLElement} */ (cornerElements[0]);
	cornerElement.setAttribute('data-accept', 'any-13');

	const cardElement = document.createElement('div');
	cardElement.setAttribute('data-card', 'clubs-13');
	cardElement.className = 'card card--run';
	cardElement.style.left = '0px';
	cardElement.style.top = '0px';
	Object.defineProperty(cardElement, 'offsetLeft', { configurable: true, value: 0 });
	Object.defineProperty(cardElement, 'offsetTop', { configurable: true, value: 0 });
	Object.defineProperty(cardElement, 'clientWidth', { configurable: true, value: 75 });
	Object.defineProperty(cardElement, 'clientHeight', { configurable: true, value: 100 });
	tableElement.append(cardElement);
	bindOnDragDrop(cardElement);

	return { cardElement, state };
}

/**
 * Прогон кода при отсутствующем глобале `TouchEvent` — как в браузере без сенсорного ввода
 *
 * @type {(callback: () => void) => void}
 */
function runWithoutTouchEventGlobal(callback) {
	const globals = /** @type {Record<string, unknown>} */ (/** @type {unknown} */ (globalThis));
	const previousTouchEvent = globals.TouchEvent;
	delete globals.TouchEvent;

	try {
		callback();
	} finally {
		globals.TouchEvent = previousTouchEvent;
	}
}

describe('Клиент/on-drag-drop', () => {
	before(async () => {
		setupDomFixture();
		await loadClientModules();
	});

	test('Добавляет класс перетаскивания и слушатели событий', async () => {
		const { bindOnDragDrop } = await import('#client/modules/functions/on-drag-drop.js');
		const { tableElement } = await import('#client/modules/settings.js');

		const cardElement = document.createElement('div');
		cardElement.setAttribute('data-card', 'clubs-5');
		cardElement.className = 'card card--run';
		tableElement.append(cardElement);

		bindOnDragDrop(cardElement);

		assert.strictEqual(cardElement.classList.contains('card--draggable'), true);
	});

	test('Увеличивает счётчик приставленных карт при попадании в угол', async () => {
		const { cardElement, state } = await prepareCornerDrop();

		const coords = { clientX: 0, clientY: 0 };
		cardElement.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, cancelable: true, ...coords }));
		document.dispatchEvent(new MouseEvent('mousemove', { bubbles: true, cancelable: true, ...coords }));
		document.dispatchEvent(new MouseEvent('mouseup', { bubbles: true, cancelable: true, ...coords }));

		assert.strictEqual(state.numberOfAttached, 1);
		assert.strictEqual(state.cornerSuits.includes('clubs'), true);
	});

	test('Перетаскивание мышью не требует глобала TouchEvent', async () => {
		const { cardElement, state } = await prepareCornerDrop();

		const coords = { clientX: 0, clientY: 0 };
		runWithoutTouchEventGlobal(() => {
			cardElement.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, cancelable: true, ...coords }));
			document.dispatchEvent(new MouseEvent('mousemove', { bubbles: true, cancelable: true, ...coords }));
			document.dispatchEvent(new MouseEvent('mouseup', { bubbles: true, cancelable: true, ...coords }));
		});

		assert.strictEqual(state.numberOfAttached, 1);
	});

	test('Перетаскивание тачем узнаётся без глобала TouchEvent', async () => {
		const { cardElement, state } = await prepareCornerDrop();

		const changedTouches = [{ clientX: 0, clientY: 0 }];
		runWithoutTouchEventGlobal(() => {
			cardElement.dispatchEvent(createTouchEvent('touchstart', changedTouches));
			document.dispatchEvent(createTouchEvent('touchmove', changedTouches));
			document.dispatchEvent(createTouchEvent('touchend', changedTouches));
		});

		assert.strictEqual(state.numberOfAttached, 1);
		assert.strictEqual(state.cornerSuits.includes('clubs'), true);
	});
});
