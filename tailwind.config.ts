import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: {
    colors: { primary: "#2563EB", secondary: "#0F172A", accent: "#F59E0B", bg: "#F8FAFC", surface: "#FFFFFF", ink: "#1E293B" },
    fontFamily: { sans: ["Inter", "Hind Siliguri", "system-ui", "sans-serif"] },
  }},
  plugins: [],
};
export default config;
