# Тестирование well.efiand.ru

Общая конвенция — [`agents/site-core/testing.md`](site-core/testing.md).

## Project-specific

- **Игра** — `../test/client/*.spec.js` (16 spec); DOM — [`../test/_helpers/dom-fixture.js`](../test/_helpers/dom-fixture.js) + `loadClientModules()`
- **Шаблоны** — `../test/templates/{rules,sprite,table}.spec.js`
- **Inline SSR** — `../test/server/page.spec.js`: `<style>`, `<script type="module">`, cookie-баннер, gated Metrika; `../test/client/cookie-consent-reload.spec.js` — repeat-visit
- **Integration** — `../test/integration/validate.spec.js`: `useIntegrationFixture`, title «Колодец», `#privacy`, 404
- **Стражи конвенций** — `../test/project/naming.spec.js` и `../test/styles/structure.spec.js`: оба — вызовы ядровых фабрик, глаголы издания и набор правил — в [`project.md`](project.md)
