/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
    "./*.{js,jsx}" // ✅ so files like Contact.jsx and 3d-card.jsx at root are scanned
  ],
  theme: { extend: {} },
  plugins: [],
};
