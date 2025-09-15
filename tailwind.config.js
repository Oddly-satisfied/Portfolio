
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'mono': ['JetBrains Mono', 'Fira Code', 'Consolas', 'Monaco', 'monospace'],
        'sans': ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        'terminal': {
          'bg': '#0d1117',
          'surface': '#161b22',
          'border': '#30363d',
          'green': '#7c3aed',
          'blue': '#58a6ff',
          'purple': '#a5a5f5',
          'text': '#f0f6fc',
          'muted': '#8b949e',
        },
        'code': {
          'keyword': '#ff7b72',
          'string': '#a5c261',
          'function': '#d2a8ff',
          'comment': '#8b949e',
          'variable': '#ffa657',
        }
      },
      animation: {
        'blink': 'blink 1s infinite',
        'float': 'float 3s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        blink: {
          '0%, 50%': { opacity: '1' },
          '51%, 100%': { opacity: '0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px #7c3aed, 0 0 10px #7c3aed, 0 0 15px #7c3aed' },
          '100%': { boxShadow: '0 0 10px #7c3aed, 0 0 20px #7c3aed, 0 0 30px #7c3aed' },
        }
      }
    },
  },
  plugins: [],
}
