/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'army-green': '#4B5320',
        'dark-olive': '#2F3E1F',
        sand: '#C2B280',
        'deep-brown': '#3B2F2F',
        saffron: '#FF9933',
        charcoal: '#1A1A1A',
        gunmetal: '#232323',
      },
      fontFamily: {
        display: ['"Oswald"', 'sans-serif'],
        body: ['"Source Sans 3"', 'sans-serif'],
      },
      backgroundImage: {
        mesh: 'linear-gradient(135deg, rgba(75,83,32,0.9), rgba(35,51,30,0.95))',
        'noise-texture': "url('data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'200\' height=\'200\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\' opacity=\'0.08\'/%3E%3C/svg%3E')",
      },
      boxShadow: {
        panel: '0 8px 25px rgba(0,0,0,0.35)',
      },
    },
  },
  plugins: [],
}
