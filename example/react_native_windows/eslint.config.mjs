import { defineConfig, globalIgnores } from "@eslint/config-helpers";

export default defineConfig([
  globalIgnores([
    ".DS_Store",
    "build/",
    "*.pbxuser",
    "!default.pbxuser",
    "*.mode1v3",
    "!default.mode1v3",
    "*.mode2v3",
    "!default.mode2v3",
    "*.perspectivev3",
    "!default.perspectivev3",
    "xcuserdata",
    "*.xccheckout",
    "*.moved-aside",
    "DerivedData",
    "*.hmap",
    "*.ipa",
    "*.xcuserstate",
    ".idea",
    ".gradle",
    "local.properties",
    "*.iml",
    "node_modules/",
    "npm-debug.log",
    "yarn-error.log",
    "buck-out/",
    "\.buckd/",
    "*.keystore",
    "!debug.keystore",
    "*/fastlane/report.xml",
    "*/fastlane/Preview.html",
    "*/fastlane/screenshots",
    "*.jsbundle",
    "/ios/Pods/",
  ]),
  {
    // TODO: Custom rule migrations for v9 are handled by a separate codemod: @eslint/v8-to-v9-custom-rules
    // TODO: For unsupported plugins or extends, check whether the plugin author has released ESLint v9 support and follow their migration guide once it's available.
    extends: [
      //"@react-native-community"
    ],
    languageOptions: {
      globals: {},
      parserOptions: {},
    },
  },
]);
