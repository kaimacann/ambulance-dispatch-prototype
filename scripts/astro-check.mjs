#!/usr/bin/env node
/**
 * scripts/astro-check.mjs
 * Runs Astro's diagnostics against the repository TypeScript project.
 */

/*//////////////////////////////////////////////////
IMPORTS
//////////////////////////////////////////////////*/

// API
import { check } from '@astrojs/check';

process.exitCode = (await check({ root: process.cwd(), tsconfig: 'config/tsconfig.json' })) ? 1 : 0;
