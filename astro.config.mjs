// @ts-check
import { defineConfig } from "astro/config";

// Replace USERNAME with your GitHub username.
// If you name the repository USERNAME.github.io, the site lives at
// https://USERNAME.github.io and no `base` is needed (recommended).
// With a custom domain later, put that domain here instead.
export default defineConfig({
  site: "https://miannaeem-lab.github.io",
  trailingSlash: "ignore",
});
