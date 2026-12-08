/**
 * config/postcss.config.mjs
 * PostCSS plugins and Tailwind configuration for Astro builds.
 */

/*//////////////////////////////////////////////////
IMPORTS
//////////////////////////////////////////////////*/

// API
import { fileURLToPath } from 'node:url';
export default { plugins: { tailwindcss: { config: fileURLToPath(new URL('./tailwind.config.mjs', import.meta.url)) }, autoprefixer: {} } };
