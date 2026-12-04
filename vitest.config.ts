import { defineConfig } from "vite-plus";

export default defineConfig({
  test: {
    name: "jsdomTest",
    environment: "jsdom",
    coverage: {
      provider: "istanbul",
      reporter: ["text", "lcov"],
      include: ["src/**/*.ts"],
    },
  },
});
