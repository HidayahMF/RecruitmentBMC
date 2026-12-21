import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: "#005BAA", hover: "#004A8C", soft: "#EAF3FC" },
        canvas: "#F8FAFC",
        ink: "#0F172A",
        muted: "#64748B",
        line: "#E2E8F0",
      },
      boxShadow: { soft: "0 14px 40px rgba(15, 23, 42, 0.08)" },
      maxWidth: { reading: "680px" },
    },
  },
  plugins: [],
} satisfies Config;
