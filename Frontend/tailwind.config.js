/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'aero-black': '#0f1115',
                'aero-card': '#1a1d23',
            }
        },
    },
    plugins: [],
}