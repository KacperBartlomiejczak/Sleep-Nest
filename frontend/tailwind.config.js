/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  presets: [require("nativewind/preset")],
  // TODO: map ../tokens.ts here (DESIGN.md: tokens only, no hex in components)
  theme: { extend: {} },
  plugins: [],
};
