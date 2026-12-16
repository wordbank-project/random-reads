import tseslint from "typescript-eslint";
import tsdoc from "eslint-plugin-tsdoc";

export default tseslint.config(
  {
    ignores: ["dist/**"],
  },
  ...tseslint.configs.recommended,
  {
    rules: {
      // Require braces on every if/for/while body, even single-statement ones.
      curly: ["error", "all"],
    },
  },
  {
    // Comments follow TSDoc.
    files: ["**/*.ts"],
    plugins: { tsdoc },
    rules: {
      "tsdoc/syntax": "warn",
    },
  }
);
