import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#07111f",
        mist: "#f5f7fb",
        aurora: "#2dd4bf",
        ember: "#fb7185",
        signal: "#facc15"
      },
      boxShadow: {
        glass: "0 24px 70px rgba(15, 23, 42, 0.18)",
        glow: "0 0 40px rgba(45, 212, 191, 0.35)"
      },
      fontFamily: {
        sans: ["Google Sans", "Product Sans", "var(--font-inter)", "Inter", "ui-sans-serif", "system-ui"],
        mono: ["var(--font-jetbrains)", "JetBrains Mono", "ui-monospace", "SFMono-Regular"]
      }
    },
  },
  plugins: [],
};

export default config;
