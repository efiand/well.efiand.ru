# Агентские конвенции well.efiand.ru

Тонкий вход: содержимое — в каталогах [`agents/site-core/`](agents/site-core/) (shared-конвенции, junction → `node_modules/site-core/agents/`, ставит `site-core-postinstall`) и [`agents/`](agents/) (host-only правила); здесь не дублируется. Перед правками кода, тестами, политикой или workflow читай релевантный файл (или все — если контекст неизвестен). При конфликте приоритет у конвенции уровня хоста.

| Файл                                                                     | О чём                                                                                         | Когда читать                                            |
| ------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| [`agents/site-core/communication.md`](agents/site-core/communication.md) | язык общения; термин «конвенция»                                                              | всегда                                                  |
| [`agents/site-core/code-style.md`](agents/site-core/code-style.md)       | именование, порядок в модуле, комментарии, JS/DOM, CSS (BEM), SSR-архитектура, линтинг и типы | при любых правках кода и конфигов                       |
| [`agents/site-core/privacy.md`](agents/site-core/privacy.md)             | политика обработки ПДн: структура, UI-согласие, тесты                                         | при изменениях сбора данных (Metrika, формы) и политики |
| [`agents/site-core/testing.md`](agents/site-core/testing.md)             | организация тестов                                                                            | при написании и правке тестов                           |
| [`agents/site-core/workflow.md`](agents/site-core/workflow.md)           | git и документация, tmp/, Serena и CodeGraph (MCP), .gitignore, GitHub Actions                | при git-операциях, релизе, CI, временных файлах         |
| [`agents/project.md`](agents/project.md)                                 | структура проекта (inline SSR, configure-site, деплой)                                        | при любых правках                                       |
| [`agents/privacy.md`](agents/privacy.md)                                 | дополнения политики хоста (inline `#privacy`, cookie/Metrika)                                 | при изменениях политики                                 |
| [`agents/testing.md`](agents/testing.md)                                 | project-specific тесты                                                                        | при написании и правке тестов                           |
