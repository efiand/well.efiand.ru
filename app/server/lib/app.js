import '#common/configure-site.js';
import { renderErrorPage } from '#common/templates/error-page.js';
import { renderLayout } from '#common/templates/layout.js';
import { setSiteConfig } from '#core/common/lib/site-config.js';
import { createRenderPage } from '#core/common/templates/page.js';
import { createHostApp } from '#core/server/lib/create-host-app.js';
import { renderInlinePageAssets } from '#server/lib/page.js';
import { routes } from '#server/routes/index.js';

setSiteConfig({ routes });

const renderPage = createRenderPage({
	fonts: [],
	renderLayout,
	renderPageAssetsFn: renderInlinePageAssets,
});

const { closeApp, createApp, getAppHost, waitForApp } = createHostApp({
	renderErrorPage,
	renderPage,
});

export { closeApp, createApp, getAppHost, renderPage, waitForApp };
