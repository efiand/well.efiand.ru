import { rulesElement } from '#client/modules/settings.js';

const PRIVACY_HASH = '#privacy';
const RULES_HASH = '#rules';

/**
 * Раскрытие модального окна при переходе по якорю
 *
 * Ссылка политики ведёт на `#privacy` внутри свёрнутой модалки: core-правило
 * `[hidden] { display: none !important }` гасит `:target`-переключение, поэтому
 * видимость возвращает тот же слой, который её и убирает — скрипт игры.
 * Вызывается и как обработчик `hashchange`, и напрямую на старте страницы.
 *
 * @type {() => void}
 */
export function revealRulesOnHash() {
	const { hash } = window.location;

	if (hash === PRIVACY_HASH || hash === RULES_HASH) {
		rulesElement.hidden = false;
	}
}
