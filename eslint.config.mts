import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
import { defineConfig } from "eslint/config";
import eslintPluginPrettier from "eslint-plugin-prettier/recommended";


export default defineConfig([
  // { 
  //   files: ["**/*.{js,mjs,cjs,ts,mts,cts}"], 
  //   plugins: { js }, 
  //   extends: ["js/recommended"], 
  //   languageOptions: { 
  //     globals: { ...globals.browser, ...globals.node } 
  //   } 
  // },
  tseslint.configs.recommended,
  ...tseslint.configs.recommended,
  eslintPluginPrettier,
  {
    files: ["**/*.{js,mjs,cjs,ts,mts,cts}"],

    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
      },
      // parserOptions: {
      //   project: "./tsconfig.json",
      //   ecmaVersion: 2020,
      //   sourceType: "module",
      // },
    },

    rules: {
      "prettier/prettier": "error",
      "@typescript-eslint/explicit-function-return-type": "warn",
      "@typescript-eslint/no-explicit-any": "error",
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
        },
      ],
      "no-console": "off",
    },
  },
  {
    files: ["src/**/*.ts"],
    languageOptions: {
      parserOptions: {
        project: "./tsconfig.json",
      },
    },
  },
  {
    files: ["tests/**/*.ts", "**/*.test.ts", "**/*.spec.ts"],
    rules: {
      "@typescript-eslint/no-explicit-any": "off",
    },
  },
  {
    ignores: [
      "node_modules/**",
      "dist/**",
      "coverage/**",
      "build/**",
      "*.config.js",
      "*.config.mjs",
    ],
  },
]);
