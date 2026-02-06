import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  // Make `dark:` respond to BOTH `.dark` and `[data-theme="dark"]`
  // so it works with our theme toggle + SSR-safe init script.
  darkMode: ["class", "[data-theme=\"dark\"]"],
  theme: {
    extend: {},
  },
  plugins: [],
};

export default config;
