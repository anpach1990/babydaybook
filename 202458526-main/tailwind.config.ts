import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        body: ["var(--font-body)"],
        heading: ["var(--font-heading)"]
      },
      colors: {
        mist: "#f8f3ec",
        linen: "#efe6dc",
        paper: "#fffdf9",
        shell: "#f5eee5",
        sage: "#a8baa7",
        rose: "#d9a39a",
        peach: "#e7c0a5",
        taupe: "#b79f8d",
        sky: "#c9d9df",
        border: "#e5d9ce",
        ink: "#352f2c"
      },
      boxShadow: {
        soft: "0 18px 44px -28px rgba(53, 47, 44, 0.28)",
        card: "0 22px 50px -30px rgba(53, 47, 44, 0.24)",
        glow: "0 20px 50px -34px rgba(217, 163, 154, 0.5)"
      },
      borderRadius: {
        soft: "1.5rem",
        xl2: "1.75rem"
      }
    }
  },
  plugins: []
};

export default config;
