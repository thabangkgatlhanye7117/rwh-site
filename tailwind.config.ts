import type { Config } from 'tailwindcss'

// Palette is STRICTLY black, white/off-white and neon lime (+ greys for secondary text).
const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0A0A0A',
        paper: '#F2F2F0',
        lime: 'var(--lime)',
        mute: '#8A8A86',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        body: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      letterSpacing: { wide2: '0.04em' },
    },
  },
  plugins: [],
}
export default config
