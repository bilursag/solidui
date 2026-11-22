/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './App.tsx',
    // SolidUI's compiled components, so Tailwind generates the classes they use.
    './node_modules/@solidui/native/lib/**/*.js',
    '../../node_modules/@solidui/native/lib/**/*.js',
  ],
  presets: [require('nativewind/preset'), require('@solidui/native/tailwind-preset')],
};
