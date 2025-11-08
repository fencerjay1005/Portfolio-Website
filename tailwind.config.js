/** @type {import('tailwindcss').Config} */
export default {
    content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}'
    ],
    theme: {
    extend: {
    keyframes: {
    blob: {
    '0%': { transform: 'translate(0px, 0px) scale(1)' },
    '33%': { transform: 'translate(30px, -50px) scale(1.1)' },
    '66%': { transform: 'translate(-20px, 20px) scale(0.9)' },
    '100%': { transform: 'translate(0px, 0px) scale(1)' }
    }
    },
    animation: {
    blob: 'blob 8s infinite',
    'delay-2000': 'blob 8s infinite 2s',
    'delay-4000': 'blob 8s infinite 4s'
    }
    }
    },
    plugins: []
    }