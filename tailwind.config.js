/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['DM Sans', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      colors: {
        db: {
          lava: '#FF3621',
          'lava-dark': '#E02815',
          navy: '#1B3139',
          'navy-deep': '#112228',
          canvas: '#F8F9FA',
          surface: '#FFFFFF',
          border: '#E5E7EB',
          muted: '#6B7280',
          body: '#4B5563',
        },
      },
      boxShadow: {
        card: '0 1px 2px rgba(27, 49, 57, 0.04)',
        'card-hover': '0 12px 28px -12px rgba(27, 49, 57, 0.14), 0 4px 10px -4px rgba(27, 49, 57, 0.06)',
        sidebar: '1px 0 0 #E5E7EB, 8px 0 24px -16px rgba(27, 49, 57, 0.06)',
        drawer: '-20px 0 50px -15px rgba(27, 49, 57, 0.18)',
      },
    },
  },
  plugins: [],
};
