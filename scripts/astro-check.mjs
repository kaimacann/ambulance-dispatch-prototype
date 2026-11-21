#!/usr/bin/env node
/**
 * scripts/astro-check.mjs
 */

/*//////////////////////////////////////////////////
IMPORTS
//////////////////////////////////////////////////*/

import { check } from '@astrojs/check';

process.exitCode = (await check({ root: process.cwd(), tsconfig: 'config/tsconfig.json' })) ? 1 : 0;
