import type { Config } from 'tailwindcss';
import daisyui from 'daisyui';

export default {
  content: [
    './src/**/*.{html,ts,tsx}',
  ],
  theme: {
    extend: {
      boxShadow: {
        card: '0 8px 20px rgba(0,0,0,0.15)',
      },
    },
  },
  plugins: [daisyui],
  daisyui: {
    themes: [
      {
        white: {
          primary: '#2563eb',
          secondary: '#7c3aed',
          accent: '#06b6d4',
          neutral: '#1f2937',
          'base-100': '#ffffff',
          'base-200': '#f9fafb',
          'base-300': '#f3f4f6',
          info: '#0ea5e9',
          success: '#10b981',
          warning: '#f59e0b',
          error: '#ef4444',
          '--rounded-box': '0rem',
          '--rounded-btn': '0rem',
          '--rounded-badge': '0rem',
        },
      },
      {
        sapphire: {
          primary: '#0f766e',
          secondary: '#0d9488',
          accent: '#14b8a6',
          neutral: '#1f2937',
          'base-100': '#f0fdfa',
          'base-200': '#ccfbf1',
          'base-300': '#99f6e4',
          info: '#06b6d4',
          success: '#14b8a6',
          warning: '#f59e0b',
          error: '#ef4444',
          '--rounded-box': '0rem',
          '--rounded-btn': '0rem',
          '--rounded-badge': '0rem',
        },
      },
      {
        sunset: {
          primary: '#ea580c',
          secondary: '#f97316',
          accent: '#ec4899',
          neutral: '#1f2937',
          'base-100': '#fef3c7',
          'base-200': '#fde68a',
          'base-300': '#fcd34d',
          info: '#0284c7',
          success: '#059669',
          warning: '#d97706',
          error: '#dc2626',
          '--rounded-box': '0rem',
          '--rounded-btn': '0rem',
          '--rounded-badge': '0rem',
        },
      },
    ],
    darkTheme: 'sapphire',
  },
} satisfies Config;
