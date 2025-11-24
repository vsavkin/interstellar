const { FlatCompat } = require("@eslint/eslintrc");
const baseConfig = require("../../eslint.config.js");

const compat = new FlatCompat({
  baseDirectory: __dirname,
  resolvePluginsRelativeTo: __dirname,
});

module.exports = [
  ...baseConfig,
  ...compat.config({
    extends: [
      "plugin:cypress/recommended",
      "plugin:@nx/react-typescript",
      "next",
      "next/core-web-vitals",
    ],
    ignorePatterns: ["!**/*", ".next/**/*"],
    overrides: [
      {
        files: ["**/*.ts", "**/*.tsx", "**/*.js", "**/*.jsx"],
        rules: {
          "@next/next/no-html-link-for-pages": ["error", "apps/warp-drive-manager/pages"],
        },
      },
      {
        files: ["**/*.ts", "**/*.tsx"],
        rules: {},
      },
      {
        files: ["**/*.js", "**/*.jsx"],
        rules: {},
      },
      {
        files: ["**/*.cy.{ts,js,tsx,jsx}", "cypress/**/*.{ts,js,tsx,jsx}"],
        rules: {},
      },
    ],
    languageOptions: {
      globals: {
        window: "readonly",
        document: "readonly",
      },
    },
  }),
];
