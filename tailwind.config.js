/** @type {import('tailwindcss').Config} */
module.exports = {
// Qaysi fayllarda className ishlaydi
content: ["./app/**/*.{js,jsx,ts,tsx}","./components/**/*.{js,jsx,ts,tsx}"],

// NativeWind preset
presets: [require("nativewind/preset")],

theme: {
extend: {},
  },
plugins: [],
};

