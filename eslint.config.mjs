// Made by Dewin van Zaanen

// @ts-check
import pluginJs from "@eslint/js";
import pluginTs from "typescript-eslint";
import pluginDecorator from "eslint-plugin-decorator-position";
import pluginJsdoc from "eslint-plugin-jsdoc";
import eslintConfigPretter from "eslint-config-prettier";

export default pluginTs.config({
	files: ["**/*.ts"],
	plugins: {
		pluginJsdoc,
		pluginDecorator
	},
	...pluginTs.configs.disableTypeChecked,
	extends: [
		pluginJsdoc.configs["flat/recommended-typescript"],
		pluginJsdoc.configs["flat/contents-typescript"],
		pluginJsdoc.configs["flat/logical-typescript"],
		pluginJsdoc.configs["flat/stylistic-typescript"],
		pluginJs.configs.recommended,
		...pluginTs.configs.recommended,
		...pluginTs.configs.stylistic,
		eslintConfigPretter
	],
	rules: {
		// Decorators
		"pluginDecorator/decorator-position": [
			"warn",
			{
				printWidth: 0,
				properties: "above",
				methods: "above"
			}
		],
		// Code quality
		"@typescript-eslint/no-inferrable-types": 0,
		"@typescript-eslint/typedef": [
			"warn",
			{
				"variableDeclaration": true,
				"memberVariableDeclaration": true
			}
		],
		"@typescript-eslint/no-empty-function": [
			"warn",
			{
				"allow": ["constructors"]
			}
		],
		"@typescript-eslint/no-unused-vars": [
			"warn",
			{
				"args": "all",
				"argsIgnorePattern": "^_",
				"caughtErrors": "all",
				"caughtErrorsIgnorePattern": "^_",
				"destructuredArrayIgnorePattern": "^_",
				"varsIgnorePattern": "^_",
				"ignoreRestSiblings": true
			}
		],
		"@typescript-eslint/explicit-function-return-type": "warn",
		"@/quotes": [
			"warn",
			"double",
			{
				"avoidEscape": true,
				"allowTemplateLiterals": true
			}
		],
		"@typescript-eslint/explicit-member-accessibility": "warn",
		"@typescript-eslint/prefer-for-of": "off",
		"semi": ["warn", "always"],
		// Formatting
		"padding-line-between-statements": [
			"warn",
			{ blankLine: "always", prev: "*", next: "block" },
			{ blankLine: "always", prev: "block", next: "*" },
			{ blankLine: "always", prev: "*", next: "block-like" },
			{ blankLine: "always", prev: "block-like", next: "*" }
		],
		// Naming conventions
		"@typescript-eslint/naming-convention": [
			"warn",
			{
				"selector": "variable",
				"format": ["strictCamelCase"],
				"leadingUnderscore": "allow"
			},
			{
				"selector": "function",
				"format": ["strictCamelCase"]
			},
			{
				"selector": "class",
				"format": ["StrictPascalCase"]
			},
			{
				"selector": "classMethod",
				"format": ["strictCamelCase"]
			},
			{
				"selector": "classProperty",
				"format": ["strictCamelCase"],
				"leadingUnderscore": "allow"
			},
			{
				"selector": "parameter",
				"format": ["strictCamelCase"],
				"leadingUnderscore": "allow"
			},
			{
				"selector": "parameterProperty",
				"format": ["strictCamelCase"],
				"leadingUnderscore": "allow"
			},
			{
				"selector": "interface",
				"format": ["StrictPascalCase"]
			},
			{
				"selector": "typeProperty",
				"format": ["strictCamelCase"]
			},
			{
				"selector": "objectLiteralProperty",
				"format": ["strictCamelCase"],
				"leadingUnderscore": "allow"
			},
			{
				"selector": "objectLiteralMethod",
				"format": ["strictCamelCase"],
				"leadingUnderscore": "allow"
			}
		],
		// JSDoc
		"jsdoc/require-jsdoc": [
			"warn",
			{
				require: {
					FunctionDeclaration: true,
					ArrowFunctionExpression: false,
					ClassDeclaration: false,
					ClassExpression: false,
					FunctionExpression: false,
					MethodDefinition: true,
				},
				exemptEmptyFunctions: true,
				checkConstructors: false,
				checkGetters: false,
				checkSetters: false,
				enableFixer: false
			}
		],
		"jsdoc/check-values": [
			"warn",
			{
				"allowedAuthors": [
					"Noah Benabdallah",
					"Tin Nguyen",
					"Finn Tigchelaar",
					"Robin Walthuis",
					"Martijn Thorig",
                    "Quinten Vos"
				]
			}
		],
		"jsdoc/no-restricted-syntax": [
			"warn",
			{
				contexts: [
					{
						comment: "JsdocBlock:not(JsdocBlock:has(JsdocTag[tag=/author/]))",
						context: "any",
						message: "Author tag must be present",
					},
				]
			}
		],
		"jsdoc/sort-tags": [
			"warn",
			{
				"tagSequence": [{ "tags": ["param", "returns", "template", "author", "todo"] }]
			}
		]
	}
},
{
	"files": ["**/*.sequelize.ts"],
	"rules": {
		"@typescript-eslint/naming-convention": [
			"warn",
			{
				"selector": "variable",
				"format": ["strictCamelCase"],
				"leadingUnderscore": "allow"
			},
			{
				"selector": "function",
				"format": ["strictCamelCase"]
			},
			{
				"selector": "class",
				"format": ["StrictPascalCase"]
			},
			{
				"selector": "classMethod",
				"format": ["strictCamelCase"]
			},
			{
				"selector": "classProperty",
				"format": ["strictCamelCase"],
				"leadingUnderscore": "allow"
			},
			{
				"selector": "parameter",
				"format": ["strictCamelCase"],
				"leadingUnderscore": "allow"
			},
			{
				"selector": "parameterProperty",
				"format": ["strictCamelCase"],
				"leadingUnderscore": "allow"
			},
			{
				"selector": "interface",
				"format": ["StrictPascalCase"]
			},
		]
	}
},
{
	"files": ["**/orm/**/*.ts"],
	"rules": {
		"@typescript-eslint/naming-convention": [
			"warn",
			{
				"selector": "variable",
				"format": ["strictCamelCase"],
				"leadingUnderscore": "allow"
			},
			{
				"selector": "function",
				"format": ["strictCamelCase"]
			},
			{
				"selector": "class",
				"format": ["StrictPascalCase"]
			},
			{
				"selector": "classMethod",
				"format": ["strictCamelCase"]
			},
			{
				"selector": "parameter",
				"format": ["strictCamelCase"],
				"leadingUnderscore": "allow"
			},
			{
				"selector": "parameterProperty",
				"format": ["strictCamelCase"],
				"leadingUnderscore": "allow"
			},
			{
				"selector": "interface",
				"format": ["StrictPascalCase"]
			},
			{
				"selector": "objectLiteralMethod",
				"format": ["strictCamelCase"],
				"leadingUnderscore": "allow"
			}
		]
	}
});
