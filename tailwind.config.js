/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                // Background colors from design.json
                'bg-main': '#0E0E0E',
                'bg-surface': '#181818',
                // Text colors
                'text-primary': '#FFFFFF',
                'text-secondary': '#CCCCCC',
                // Accent colors
                'accent-teal': '#00D2C6',
            },
            spacing: {
                // Custom spacing from design.json
                'global': '24px',
                'section': '56px',
                'component': '20px',
            },
            borderRadius: {
                // Corner radius from design.json
                'sm-custom': '6px',
                'md-custom': '12px',
                'lg-custom': '20px',
            },
            fontSize: {
                // Typography scale from design.json
                'hero': ['40px', { lineHeight: '1.2', letterSpacing: '-0.025em', fontWeight: '700' }],
                'section-title': ['28px', { lineHeight: '1.3', fontWeight: '600' }],
                'card-title': ['20px', { lineHeight: '1.4', fontWeight: '600' }],
                'body': ['16px', { lineHeight: '1.5', fontWeight: '400' }],
                'small-label': ['14px', { lineHeight: '1.4', fontWeight: '500', textTransform: 'uppercase' }],
            },
            boxShadow: {
                'card': '0 4px 20px rgba(0, 0, 0, 0.3)',
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
