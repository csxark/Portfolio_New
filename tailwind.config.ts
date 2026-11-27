import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-geist-sans)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        bg: '#E9EBEF',
        surface: '#F4F5F7',
        accent: '#FF7F2A',
        'accent-hover': '#E96D1B',
        'accent-soft': '#FFE2CF',
        'text-primary': '#000000',
        'text-muted': '#536773',
        border: '#CDD3D9',
      },
    },
  },
  plugins: [],
};

export default config;
export type { Config };
