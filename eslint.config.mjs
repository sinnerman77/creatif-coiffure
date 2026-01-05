import js from "@eslint/js";
import globals from "globals";

export default [
	js.configs.recommended,
	{
		languageOptions: {
			ecmaVersion: "latest",
			globals: {
				...globals.browser,
				...globals.node,
				...globals.jest,
				...globals.serviceworker,
				fail: "readonly",
				structuredClone: "readonly",
			},
		},
		rules: {
			// Indentation : 2 espaces (cohérent avec Prettier)
			// indent is handled by Prettier to avoid conflicts
			indent: "off",
			// Guillemets doubles
			quotes: ["error", "double", { avoidEscape: true }],
			// Points-virgules obligatoires
			semi: ["error", "always"],
			// Variables non utilisées = warning (pas error, pratique en dev)
			"no-unused-vars": "warn",
			// Longueur maximale de ligne
			"max-len": [
				"warn",
				{
					code: 100,
					ignoreUrls: true,
					ignoreStrings: true,
					ignoreTemplateLiterals: true,
				},
			],
			// Console.log autorisé en développement
			"no-console": "off",
			// Espaces cohérents
			"space-before-function-paren": [
				"error",
				{ anonymous: "always", named: "never", asyncArrow: "always" },
			],
			// Interdire le mélange tab/space
			"no-mixed-spaces-and-tabs": "error",
		},
	},
	{
		// Ignorer les fichiers générés
		ignores: ["node_modules/**", "dist/**", "build/**", "archives/**", "**/*.min.js"],
	},
];
