/**
 * config/astro.config.mjs
 * Astro build and integration configuration for the triage demo.
 */

/*//////////////////////////////////////////////////
IMPORTS
//////////////////////////////////////////////////*/

// API
import react from '@astrojs/react';
import { defineConfig } from 'astro/config';
import { fileURLToPath } from 'node:url';
import { terraErrBoundaryIntegration as __terraErrorBoundaryIntegration } from '@terra-symposium/boundaries/astro-integration';
export default defineConfig({
	outDir: fileURLToPath(new URL('../dist/site/', import.meta.url)),
	cacheDir: fileURLToPath(new URL('../dist/cache/astro/', import.meta.url)),
	server: { port: 3000, strictPort: true },
	output: 'static',
	integrations: [__terraErrorBoundaryIntegration(), react()],
	vite: { cacheDir: fileURLToPath(new URL('../dist/cache/vite/', import.meta.url)), css: { postcss: fileURLToPath(new URL('./', import.meta.url)) } },
});
