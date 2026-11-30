import { defineConfig } from "firedeck";

export default defineConfig({
  packageManager: {
    name: "yarn",
    version: "1.22.22",
  },
  firebase: {
    projects: {
      default: ["oparedotdev", "firedeck-docs"],
    },
  },
});
