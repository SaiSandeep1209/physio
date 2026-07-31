/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#F7F9F8',       // page background — warm off-white, not clinical white
        surface: '#FFFFFF',  // cards, form fields
        ink: '#14261F',      // body + heading text — deep green-black
        primary: '#1F7A5C',  // recovery green — joints, active states, key numbers
        accent: '#E8A87C',   // warm terracotta — CTAs, stage labels
        muted: '#6B7F76',    // captions, eyebrows, secondary text
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        content: '1200px',
      },
      borderRadius: {
        card: '16px',
      },
      transitionTimingFunction: {
        physio: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
}
