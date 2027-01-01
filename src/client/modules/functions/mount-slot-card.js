import { tableElement } from '#client/modules/settings.js';

const COEFF = 75;

/**
 * Перенос карты из рана в слот при раскладке
 *
 * @type {(runCardElements: NodeListOf<HTMLElement>, index: number, slotNumber: number) => void}
 */
export function mountSlotCard(runCardElements, index, slotNumber) {
	window.setTimeout(() => {
		runCardElements[index].classList.remove('card--run');
		runCardElements[index].classList.remove('card--shirt');
		runCardElements[index].classList.add(`card--work-${slotNumber}`);
		tableElement.append(runCardElements[index]);
	}, slotNumber * COEFF);
}
