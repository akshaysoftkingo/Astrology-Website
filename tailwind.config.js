/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        './app/**/*.{js,jsx}',
        './components/**/*.{jsx,js}',
    ],
    theme: {
        extend: {
            colors: {
                'bg-page': '#fbf8fc',
                'bg-card': '#ffffff',
                'bg-light': '#f6f2f7',
                'bg-warm': '#fdf5e4',
                'bg-accent': '#f2ae1e',
                'text-primary': '#1b1b1e',
                'text-secondary': '#504534',
                'text-muted': '#8b7b67',
                'text-light': '#827561',
                'accent': '#f2ae1e',
                'accent-dark': '#7d5800',
                'accent-light': '#f3ae1c',
                'border-light': '#e9e2d8',
                'border-accent': '#d5c4ad',
                'border-accent-light': '#d5c4ad4d',
            },
            borderRadius: {
                'card': '24px',
                'card-lg': '32px',
                'card-sm': '16px',
                'pill': '999px',
                'circle': '50%',
            },
            fontSize: {
                'xs': '11px',
                'sm': '12px',
                'md': '14px',
                'lg': '16px',
                'xl': '18px',
                '2xl': '20px',
                '3xl': '24px',
                '4xl': '32px',
                '5xl': '40px',
            },
            spacing: {
                '18': '4.5rem',
                '88': '22rem',
            },
        },
    },
}