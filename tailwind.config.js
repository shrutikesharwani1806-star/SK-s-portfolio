/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        /* Light paper tones — main bg */
        paper:    "#faf6ee",
        parchment:"#f2eadb",
        cream:    "#ede3d0",
        aged:     "#e0d4be",
        ruled:    "#f7f2e8",
        /* Dark ink tones — text */
        ink:      "#1e1610",
        inkMid:   "#2e2418",
        sepia:    "#5a3e28",
        umber:    "#3d2910",
        /* Accent */
        rust:     "#9b3b2c",
        honey:    "#b87828",
        sienna:   "#8b5e3c",
        sage:     "#6b7f60",
        /* Dark sections */
        dark:     "#1a1410",
        darkMid:  "#231c14",
      },
      fontFamily: {
        display: ["'Playfair Display'", "Georgia", "serif"],
        script:  ["'Dancing Script'", "cursive"],
        body:    ["'Lora'", "Georgia", "serif"],
        elite:   ["'Special Elite'", "Courier New", "monospace"],
        sans:    ["'Inter'", "sans-serif"],
        bebas:   ["var(--font-bebas)", "sans-serif"],
      },
      boxShadow: {
        paper:     "0 4px 24px rgba(0,0,0,0.10), 0 1px 4px rgba(0,0,0,0.06)",
        "paper-md":"0 8px 32px rgba(0,0,0,0.12), 0 2px 8px rgba(0,0,0,0.06)",
        "paper-lg":"0 16px 48px rgba(0,0,0,0.14), 0 4px 12px rgba(0,0,0,0.06)",
        polaroid:  "0 8px 30px rgba(0,0,0,0.18), 0 2px 8px rgba(0,0,0,0.10)",
        sticky:    "2px 3px 8px rgba(0,0,0,0.12), 0 1px 3px rgba(0,0,0,0.08)",
        card:      "0 2px 12px rgba(0,0,0,0.08), 0 1px 3px rgba(0,0,0,0.05)",
        "dark-card":"0 8px 32px rgba(0,0,0,0.4), 0 2px 8px rgba(0,0,0,0.25)",
      },
      keyframes: {
        fadeUp: {
          "0%":   { opacity:"0", transform:"translateY(28px)" },
          "100%": { opacity:"1", transform:"translateY(0)" },
        },
        fadeIn: { "0%": { opacity:"0" }, "100%": { opacity:"1" } },
        slideLeft: {
          "0%":   { opacity:"0", transform:"translateX(-40px)" },
          "100%": { opacity:"1", transform:"translateX(0)" },
        },
        slideRight: {
          "0%":   { opacity:"0", transform:"translateX(40px)" },
          "100%": { opacity:"1", transform:"translateX(0)" },
        },
        floaty: {
          "0%,100%": { transform:"translateY(0) rotate(-2deg)" },
          "50%":     { transform:"translateY(-10px) rotate(1deg)" },
        },
        floatyAlt: {
          "0%,100%": { transform:"translateY(0) rotate(3deg)" },
          "50%":     { transform:"translateY(-8px) rotate(-1.5deg)" },
        },
        scrollDot: {
          "0%":   { transform:"translateY(0)", opacity:"1" },
          "100%": { transform:"translateY(14px)", opacity:"0" },
        },
        pulseSoft: {
          "0%,100%": { opacity:"0.5", transform:"scale(1)" },
          "50%":     { opacity:"1", transform:"scale(1.08)" },
        },
        tickerScroll: {
          "0%":   { transform:"translateX(0)" },
          "100%": { transform:"translateX(-50%)" },
        },
        stampPress: {
          "0%":   { transform:"scale(1.8) rotate(-8deg)", opacity:"0" },
          "70%":  { transform:"scale(0.97) rotate(1deg)", opacity:"1" },
          "100%": { transform:"scale(1) rotate(0deg)", opacity:"1" },
        },
        inkWrite: {
          "from": { clipPath:"inset(0 100% 0 0)" },
          "to":   { clipPath:"inset(0 0% 0 0)" },
        },
        wipeIn: {
          "from": { clipPath:"inset(0 100% 0 0)", opacity:"0" },
          "to":   { clipPath:"inset(0 0% 0 0)", opacity:"1" },
        },
      },
      animation: {
        fadeUp:    "fadeUp 0.8s cubic-bezier(0.22,1,0.36,1) forwards",
        fadeIn:    "fadeIn 0.8s ease forwards",
        slideLeft: "slideLeft 0.8s cubic-bezier(0.22,1,0.36,1) forwards",
        slideRight:"slideRight 0.8s cubic-bezier(0.22,1,0.36,1) forwards",
        floaty:    "floaty 7s ease-in-out infinite",
        floatyAlt: "floatyAlt 9s ease-in-out infinite",
        scrollDot: "scrollDot 1.6s ease-in-out infinite",
        pulseSoft: "pulseSoft 3s ease-in-out infinite",
        ticker:    "tickerScroll 35s linear infinite",
        stampPress:"stampPress 0.6s cubic-bezier(0.22,1,0.36,1) forwards",
        inkWrite:  "inkWrite 1.2s ease forwards",
        wipeIn:    "wipeIn 1s ease forwards",
      },
    },
  },
  plugins: [],
};
