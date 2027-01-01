import { registerAssetVersionTests } from '#core/test-helpers/asset-version-tests.js';

// Основание двинуть счётчик — сама правка (§ «Кеш-бастинг (хосты)» в `agents/code-style.md`):
// файлы ключа в рабочем дереве против HEAD или пин `site-core` (он попадает в URL ассета как
// `&core=` и промахивает кеш сам). Инкремент за такую правку — один: завышенное значение уже
// живёт в браузере читателя и назад не откатывается.
//
// Связи ключей берутся ядровые: `CSS` → `src/client/css/**` (сборка без `postcss.config.js`,
// отсутствующий шаблон проверки не мешает), `JS` → `src/client/**/*.js` — туда попадают
// `src/client/entries` и `src/client/modules`. По тесту на ключ, чтобы в отчёте было видно,
// какой счётчик двигается не так.
registerAssetVersionTests();
