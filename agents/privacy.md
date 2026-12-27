# well.efiand.ru — политика конфиденциальности

Общая структура §1–§10 — в [`agents/site-core/privacy.md`](site-core/privacy.md). Ниже — только дополнения для well.

## Контент

- Текст политики — inline в [`../app/common/templates/rules.js`](../app/common/templates/rules.js), якорь `#privacy`
- Дата редакции — `privacyRevisionDate` в [`../app/common/configure-site.js`](../app/common/configure-site.js)
- Отдельного роута `/privacy` **нет** — `registerPrivacyRouteTests` не используем
- Ссылка из cookie-баннера — `cookieConsent.privacyHref: '/#privacy'` в [`../app/common/configure-site.js`](../app/common/configure-site.js)
- Раскрытие модалки по якорю — [`../src/client/modules/functions/reveal-rules-on-hash.js`](../src/client/modules/functions/reveal-rules-on-hash.js) снимает `hidden` с `.rules` (core-`[hidden] { display: none !important }` перебивает `:target`), далее переключение ведёт `:target` в [`../src/client/css/blocks/rules.css`](../src/client/css/blocks/rules.css)

## Cookie / Metrika

- SSR — core `renderCookieConsent`; pill — `renderCookieConsentSettingsControl` в footer [`../app/common/templates/rules.js`](../app/common/templates/rules.js)
- Client — [`../app/common/configure-site.js`](../app/common/configure-site.js): `setSiteConfig` + `initSiteClient()` (гибридная Metrika — см. shared §7)
- [`../src/client/entries/main.js`](../src/client/entries/main.js) импортирует **только** `#common/configure-site.js` и игровую логику (без прямого `initYandexMetrika`)
- В dev `setSiteConfig` обнуляет `yandexMetrikaId` — баннер и счётчик не активны
- Формулировки §4 — как у `initYandexMetrika` (`#core/client/lib/init-yandex-metrika.js`); детали basic/full — shared §7

## Тесты

- [`../test/templates/rules.spec.js`](../test/templates/rules.spec.js) — разметка блока политики
- [`../test/integration/validate.spec.js`](../test/integration/validate.spec.js) — `#privacy` на главной
- [`../test/server/page.spec.js`](../test/server/page.spec.js) — cookie-баннер, `href="/#privacy"`, inline bundle с Metrika
- [`../test/client/reveal-rules-on-hash.spec.js`](../test/client/reveal-rules-on-hash.spec.js) — снятие `hidden` с модалки по якорю
