const { FlatCompat } = require("@eslint/eslintrc");
const js = require("@eslint/js");
const nxPlugin = require("@nx/eslint-plugin");
const globals = require("globals");

const compat = new FlatCompat({
  baseDirectory: __dirname,
  resolvePluginsRelativeTo: __dirname,
  recommendedConfig: js.configs.recommended,
  allConfig: js.configs.all,
});

module.exports = [
  {
    ignores: ["node_modules", ".next", "**/eslint.config.js"],
  },
  {
    plugins: { "@nx": nxPlugin },
  },
  ...compat.config({ extends: ["plugin:@nx/javascript"] }),
  {
    files: ["**/*.ts", "**/*.tsx", "**/*.js", "**/*.jsx"],
    rules: {
      "@nx/enforce-module-boundaries": [
        "error",
        {
          enforceBuildableLibDependency: true,
          allow: [],
          depConstraints: [
            {
              sourceTag: "*",
              onlyDependOnLibsWithTags: ["*"],
            },
          ],
        },
      ],
      "react/no-direct-mutation-state": "off",
    },
  },
  ...compat.config({ extends: ["plugin:@nx/typescript"] }).map((config) => ({
    ...config,
    files: ["**/*.ts", "**/*.tsx"],
    rules: {
      ...config.rules,
      "@typescript-eslint/no-empty-function": "off",
      "@typescript-eslint/no-unused-vars": "off",
      "@typescript-eslint/no-use-before-define": "off",
      "@typescript-eslint/no-unsafe-declaration-merging": "off",
      "cypress/no-unnecessary-waiting": "off",
    },
  })),
  ...compat.config({ extends: ["plugin:@nx/javascript"] }).map((config) => ({
    ...config,
    files: ["**/*.js", "**/*.jsx"],
    rules: {
      ...config.rules,
      "react/no-direct-mutation-state": "off",
    },
  })),
  ...compat.config({ extends: ["plugin:@nx/react"] }).map((config) => ({
    ...config,
    files: ["**/*.jsx", "**/*.tsx"],
    rules: {
      ...config.rules,
      "react/no-direct-mutation-state": "off",
    },
  })),
  ...compat.config({ extends: ["plugin:cypress/recommended"] }).map(
    (config) => ({
      ...config,
      files: [
        "apps/**/*-e2e/**/*.{ts,tsx,js,jsx}",
        "apps/**/*-e2e/*.config.{ts,js}",
        "libs/**/*-e2e/**/*.{ts,tsx,js,jsx}",
      ],
      languageOptions: {
        ...(config.languageOptions ?? {}),
        globals: {
          ...(config.languageOptions?.globals ?? {}),
          ...globals.cypress,
        },
      },
    })
  ),
  {
    files: ["**/*.spec.ts", "**/*.spec.tsx", "**/*.spec.js", "**/*.spec.jsx"],
    languageOptions: {
      globals: {
        ...globals.jest,
      },
    },
    rules: {},
  },
  {
    files: ["**/*.d.ts", "**/*.js", "**/*.jsx", "**/*.ts", "**/*.tsx"],
    rules: {
      "@typescript-eslint/no-empty-function": "off",
      "@typescript-eslint/no-use-before-define": "off",
      "@typescript-eslint/no-unsafe-declaration-merging": "off",
      "@typescript-eslint/no-unused-vars": "off",
      "@nx/enforce-module-boundaries": [
        "error",
        {
          enforceBuildableLibDependency: true,
          allow: [],
          depConstraints: [
            {
              sourceTag: "*",
              onlyDependOnLibsWithTags: ["*"],
            },
          ],
        },
      ],
    },
  },
];
