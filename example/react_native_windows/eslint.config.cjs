import { defineConfig } from "eslint/config";

export default defineConfig([
  {
    languageOptions: {
      globals: {},
      parserOptions: {}
    },
    extends: ["@react-native-community"],
  }
]);
