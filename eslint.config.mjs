import wordpress from '@wordpress/eslint-plugin';

export default [
	...wordpress.configs[ 'recommended-with-formatting' ],
	{
		languageOptions: {
			globals: {
				console: 'readonly',
				gsap: 'readonly',
				ScrollTrigger: 'readonly',
				SplitText: 'readonly',
				ScrambleTextPlugin: 'readonly',
				Lenis: 'readonly',
				Element: 'readonly',
				IntersectionObserver: 'readonly',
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
