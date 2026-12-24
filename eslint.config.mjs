import wordpress from '@wordpress/eslint-plugin';

export default [
	...wordpress.configs[ 'recommended-with-formatting' ],
	{
		languageOptions: {
			globals: {
				gsap: 'readonly',
				ScrollTrigger: 'readonly',
				SplitText: 'readonly',
				ScrambleTextPlugin: 'readonly',
				Lenis: 'readonly',
				Element: 'readonly',
				IntersectionObserver: 'readonly',
				console: 'readonly',
			},
		},
		rules: {
			'no-console': [ 'error', { allow: [ 'error' ] } ],
		},
	},
	{
		files: [ 'build.js' ],
		rules: {
			'no-console': 'off',
		},
	},
	{
		ignores: [
			'node_modules/**',
			'vendor/**',
			'build/**',
			'dist/**',
			'assets/js/**',
		],
	},
	{
		files: [ '**/.prettierrc.cjs' ],
		rules: {
			'import/no-extraneous-dependencies': 'off',
		},
	},
];
