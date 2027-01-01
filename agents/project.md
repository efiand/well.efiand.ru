# well.efiand.ru

Пасьянс «Колодец». Shared-код — [`site-core`](../node_modules/site-core) (`#core/*`). Shared-конвенции — junction [`agents/site-core/`](site-core/) (`code-style.md`, `workflow.md`, `communication.md`, …); **не дублируй** их в хосте.

## Структура

- `app/common/` — `configure-site.js`; шаблоны игры (`rules`, `sprite`, `table`, `layout`, `error-page`)
- `app/server/` — `app.js`, `page.js` (inline assets), роуты
- `src/client/` — `entries/main.js`, `modules/functions/*` (игровая логика), `css/blocks/`, `css/common/`
- `src/types/` — `game.d.ts`, `global.d.ts` (Telegram WebApp)

## Inline SSR

CSS/JS инлайнятся в HTML (`createRenderInlinePageAssets` + `renderPageAssetsFn` в `createRenderPage`). PostCSS — fallback [`postcss.base.js`](../node_modules/site-core/config/postcss.base.js) в `inline-bundle`. Build без `postcss`/`rolldown` в CLI — бандлинг при SSR.

## configure-site

[`../app/common/configure-site.js`](../app/common/configure-site.js) — `baseHost`, `projectTitle`, `yandexMetrikaId`, `privacyRevisionDate`, `cookieConsent.privacyHref`. [`../app/server/lib/app.js`](../app/server/lib/app.js) — `setSiteConfig({ routes })`.

## Privacy

Политика — inline-блок `#privacy` в [`../app/common/templates/rules.js`](../app/common/templates/rules.js), не отдельный `/privacy`. `registerPrivacyRouteTests` **не используем**.

## site-core

- Зависимость: `"site-core": "github:efiand/site-core#<tag>"` (локально — `file:../site-core`)
- Импорты shared: `#core/common/*`, `#core/server/*`, `#core/client/*`, `#core/test-helpers/*`
- `postinstall`: `site-core-postinstall` — junction `agents/site-core`, `.editorconfig`, `.vscode/*`, шрифты, pre-commit
- Prod assets: `version.CSS|JS` в `app/common/configure-site.js` судит ядро — `test/project/asset-version.spec.js` (`registerAssetVersionTests`), основание двинуть — правка файлов ключа в рабочем дереве против HEAD или пин `site-core`. Инкремент здесь — отметка в реестре: CSS инлайнится в HTML, поэтому в выданной странице живёт только `?v=` из `version.JS` (внешние `/cookie-consent.js`, `/sw.js`)
- CLI: `site-core-dev`, `site-core-lint`, `site-core-build-static-pages`
- **Стражи конвенций** — `test/project/naming.spec.js` — `registerNamingTests({ verbs: ['evaluate', 'reveal'] })`, `test/styles/structure.spec.js` — `registerCssStructureTests()` (полный ядровый набор, включая `own-element`: игровая разметка ведёт элементы блоками, а не вложенными тегами). Глаголы ядровый список дополняются, а не заменяются: `evaluateDrop` судит, принимается ли сброшенная карта слотом, `revealRulesOnHash` раскрывает свёрнутую модалку правил по якорю (ядровое `[hidden] { display: none !important }` гасит `:target`); перенос карты в стол — `mountSlotCard`, для него `mount` в списке ядра есть. Слово, не называющее действие (`manage`), именем не становится. Фрагмент разметки держит суффикс `Template` (`privacyRevisionTemplate` в `rules.js`)

## Деплой

Reusable `host-ci.yml` + GitHub Pages (peaceiris). Opt-out: **`[no-deploy]`**, **`[WIP]`**; skip CI: **`[skip`**. Подробнее — [`agents/site-core/workflow.md`](site-core/workflow.md).
