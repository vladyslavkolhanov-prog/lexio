import { fileURLToPath, URL } from "node:url"

import js from "@eslint/js"
import next from "@next/eslint-plugin-next"
import vitest from "@vitest/eslint-plugin"
import { defineConfig, globalIgnores, includeIgnoreFile } from "eslint/config"
import prettier from "eslint-config-prettier/flat"
import jsxA11y from "eslint-plugin-jsx-a11y"
import react from "eslint-plugin-react"
import reactHooks from "eslint-plugin-react-hooks"
import importSort from "eslint-plugin-simple-import-sort"
import storybook from "eslint-plugin-storybook"
import tailwindcss from "eslint-plugin-tailwindcss"
import ts from "typescript-eslint"

const gitignorePath = fileURLToPath(new URL(".gitignore", import.meta.url))

export default defineConfig([
  includeIgnoreFile(gitignorePath, { gitignoreResolution: true }),
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "!.storybook",
  ]),
  {
    files: ["**/*.{ts,mts,tsx}"],
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
  {
    files: ["**/*.{js,mjs,jsx,ts,mts,tsx}"],
    plugins: { js },
    extends: [js.configs.recommended],
    rules: {
      eqeqeq: "error",
      "no-console": ["warn", { allow: ["warn", "error"] }],
      "no-duplicate-imports": "error",
      "no-eval": "error",
      "no-template-curly-in-string": "error",
      "no-unreachable": "error",
      "no-useless-catch": "error",
      "no-var": "error",
      "prefer-template": "error",
    },
  },
  {
    files: ["**/*.{ts,mts,tsx}"],
    plugins: { ts },
    extends: [ts.configs.recommendedTypeChecked],
    rules: {
      "@typescript-eslint/no-unused-vars": [
        "error",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
      ],
      "@typescript-eslint/array-type": "error",
      "@typescript-eslint/no-non-null-assertion": "error",
      "@typescript-eslint/consistent-type-definitions": "off",
      "@typescript-eslint/consistent-indexed-object-style": "error",
      "@typescript-eslint/no-unnecessary-boolean-literal-compare": "error",
      "@typescript-eslint/no-unnecessary-qualifier": "error",
      "@typescript-eslint/no-unnecessary-template-expression": "error",
      "@typescript-eslint/no-unnecessary-type-arguments": "error",
      "@typescript-eslint/no-useless-empty-export": "error",
      "@typescript-eslint/prefer-literal-enum-member": "error",
      "@typescript-eslint/prefer-reduce-type-parameter": "error",
      "@typescript-eslint/prefer-string-starts-ends-with": "error",
      "@typescript-eslint/promise-function-async": "error",
      "@typescript-eslint/unified-signatures": "error",
      "@typescript-eslint/use-unknown-in-catch-callback-variable": "error",
      "@typescript-eslint/consistent-type-imports": [
        "warn",
        { prefer: "type-imports", fixStyle: "separate-type-imports" },
      ],
      "@typescript-eslint/no-misused-promises": [
        "error",
        { checksVoidReturn: { attributes: false } },
      ],
      "@typescript-eslint/no-unnecessary-condition": [
        "error",
        {
          allowConstantLoopConditions: true,
        },
      ],
      "@typescript-eslint/no-unsafe-enum-assignment": "error",
      "@typescript-eslint/no-unsafe-class-instance-assignment": "error",
    },
  },
  {
    files: ["**/*.{js,mjs,jsx,ts,mts,tsx}"],
    plugins: { react },
    settings: {
      react: {
        version: "19.3.1",
      },
    },
    extends: [
      react.configs.flat.recommended,
      react.configs.flat["jsx-runtime"],
    ],
    rules: {
      "react/boolean-prop-naming": [
        "error",
        { rule: "^(is|has|as)[A-Z]([A-Za-z0-9]?)+" },
      ],
      "react/function-component-definition": [
        "warn",
        {
          namedComponents: ["arrow-function", "function-declaration"],
        },
      ],
      "react/hook-use-state": ["error", { allowDestructuredState: true }],
      "react/jsx-fragments": ["error", "syntax"],
      "react/jsx-no-useless-fragment": "error",
      "react/jsx-props-no-spread-multi": "error",
      "react/no-this-in-sfc": "error",
      "react/style-prop-object": "error",
      "react/self-closing-comp": [
        "error",
        {
          component: true,
          html: true,
        },
      ],
    },
  },
  {
    files: ["**/*.{js,mjs,jsx,ts,mts,tsx}"],
    plugins: { reactHooks },
    extends: [reactHooks.configs.flat.recommended],
  },
  {
    files: ["**/*.{js,mjs,jsx,ts,mts,tsx}"],
    plugins: { next },
    extends: [next.configs.recommended, next.configs["core-web-vitals"]],
  },
  {
    files: ["**/*.{jsx,tsx}"],
    plugins: { jsxA11y },
    extends: [jsxA11y.flatConfigs.recommended],
  },
  {
    files: ["**/*.stories.{jsx,tsx}"],
    plugins: { storybook },
    extends: [storybook.configs["flat/recommended"]],
  },
  {
    files: ["**/*.{test,spec}.{jsx,tsx}"],
    plugins: { vitest },
    extends: [vitest.configs.recommended],
  },
  {
    files: ["**/*.{jsx,tsx}"],
    plugins: { tailwindcss },
    settings: {
      tailwindcss: {
        cssConfigPath: "./src/shared/styles/globals.css",
      },
    },
    extends: [tailwindcss.configs.recommended],
    rules: {
      "tailwindcss/classnames-order": "off",
      "tailwindcss/no-custom-classname": [
        "warn",
        { whitelist: ["u-.*", "toaster"] },
      ],
      "tailwindcss/no-unnecessary-arbitrary-value": "off",
    },
  },
  {
    files: ["**/*.{js,mjs,jsx,ts,mts,tsx}"],
    plugins: { "simple-import-sort": importSort },
    rules: {
      "simple-import-sort/imports": [
        "warn",
        {
          groups: [
            ["^\\u0000"],

            ["^react(?:$|/)"],

            ["^node:"],

            ["^@?\\w"],

            ["^@/"],

            ["^#"],

            ["^.+\\.s?css$"],

            ["^\\."],
          ],
        },
      ],

      "simple-import-sort/exports": "warn",
    },
  },

  /* restrict unnecessary imports */
  {
    files: ["**/*.{js,mjs,jsx,ts,mts,tsx}"],
    ignores: [
      "**/env.server.ts",
      "**/env.client.ts",
      "src/infrastructure/i18n/**",
      "src/shared/components/ui/link/**",
      "drizzle.config.ts",
    ],
    rules: {
      "no-restricted-properties": [
        "error",
        {
          object: "process",
          property: "env",
          message:
            "Use `import { ENV } from '@/shared/env.{client,server}'` instead to ensure validated types.",
        },
      ],
      "no-restricted-imports": [
        "error",
        {
          paths: [
            {
              name: "next/link",
              message:
                "Please import from `@/infrastructure/i18n/navigation` instead.",
            },
            {
              name: "next/navigation",
              importNames: ["redirect", "useRouter", "usePathname"],
              message:
                "Please import from `@/infrastructure/i18n/navigation` instead.",
            },
            {
              name: "next/router",
              importNames: ["useRouter"],
              message:
                "Please import from `@/infrastructure/i18n/navigation` instead.",
            },
            {
              name: "next-intl",
              importNames: ["useLocale"],
              message:
                "Please import from `@/infrastructure/i18n/navigation` instead.",
            },
            {
              name: "@/infrastructure/i18n/navigation",
              importNames: ["Link"],
              message:
                "Please import from `@/shared/components/ui/link` instead.",
            },
          ],
        },
      ],
    },
  },
  {
    files: ["**/*.{js,mjs,jsx,ts,mts,tsx}"],
    plugins: { prettier },
    extends: [prettier],
  },
])
