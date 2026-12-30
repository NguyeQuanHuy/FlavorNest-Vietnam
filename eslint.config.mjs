import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // stray copies at the repo root and one-off CommonJS helper scripts
    "patch.js",
    "page.tsx",
    "*/page.tsx",
    "scripts/**/*.js",
  ]),
  {
    rules: {
      // apostrophes and quotes in recipe prose are fine in JSX text
      "react/no-unescaped-entities": "off",
      // many components read localStorage after mount to avoid hydration mismatches; keep visible as warnings
      "react-hooks/set-state-in-effect": "warn",
    },
  },
]);

export default eslintConfig;
