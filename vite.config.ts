import { defineConfig } from "vite-plus";

export default defineConfig({
  fmt: {
    // The DevContainer mounts these paths read-only.
    ignorePatterns: [
      ".devcontainer/**",
      ".github/**",
      ".claude/**",
      ".vscode/**",
      "CLAUDE.md",
      "AGENTS.md",
    ],
  },
  lint: {
    // demoSrc imports the build output in esm/, which does not exist before the build. tsc does not check demoSrc.
    ignorePatterns: ["demoSrc/**"],
    jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
    rules: { "vite-plus/prefer-vite-plus-imports": "error" },
    options: { typeAware: true, typeCheck: true },
  },
});
