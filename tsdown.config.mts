import {defineConfig} from 'tsdown';

export default defineConfig({
	entry: ['src/index.ts'],
	format: ['cjs', 'esm'],
	dts: true,
	clean: true,
	sourcemap: true,
	minify: true,
	deps: {
		onlyBundle: [
			'core-result',
			'@luolapeikko/key-logger',
			'@luolapeikko/logger-type',
			'@luolapeikko/loglevel-type',
			'@luolapeikko/core-ts-type',
			'@luolapeikko/core-ts-error',
			'@luolapeikko/core-ts-loadable',
			'@luolapeikko/result-option',
		],
	},
	tsconfig: 'tsconfig.build.json',
});
