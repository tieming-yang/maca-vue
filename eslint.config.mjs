// @ts-check
import withNuxt from "./.nuxt/eslint.config.mjs";

export default withNuxt(
	// Your custom configs here
	{
		parser: "@typescript-eslint/parser",
		plugins: [
			"@typescript-eslint",
		],
		extends: [
			"eslint:recommended",
			"plugin:@typescript-eslint/recommended",
			"plugin:@typescript-eslint/recommended-requiring-type-checking",
		],
	},

);
