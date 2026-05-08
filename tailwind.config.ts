import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        warframe: {
          gold: "#C8A96E",
          "gold-light": "#E8C88E",
          orange: "#E05A00",
          "orange-light": "#FF7A20",
          dark: "#0A0A0F",
          darker: "#050508",
          surface: "#13131A",
          "surface-2": "#1A1A25",
          border: "#2A2A3A",
          text: "#E8E8F0",
          muted: "#8888A0",
        },
      },
      fontFamily: {
        display: ["Rajdhani", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
      keyframes: {
        glow: {
          "0%, 100%": { boxShadow: "0 0 5px rgba(200,169,110,0.3)" },
          "50%": { boxShadow: "0 0 20px rgba(200,169,110,0.6)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "fade-in": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        glow: "glow 2s ease-in-out infinite",
        shimmer: "shimmer 2s linear infinite",
        "fade-in": "fade-in 0.3s ease-out",
      },
      backgroundImage: {
        "warframe-gradient":
          "linear-gradient(135deg, #0A0A0F 0%, #13131A 50%, #0A0A0F 100%)",
        "gold-gradient":
          "linear-gradient(90deg, #C8A96E 0%, #E8C88E 50%, #C8A96E 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
