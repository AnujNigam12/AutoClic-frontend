module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {

        monsterrat: ['Montserrat'], // default
        poppins: ['var(--font-poppins)'], // named
      },
      colors: {
        primary: '#6D53F4',
      },
      dropShadow: {
        primary: '2px 2px 0 #6D53F4',
      },
    },
  },
  plugins: [],
};