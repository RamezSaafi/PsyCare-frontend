/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        white: '#FFFFFF',
        black: {
          default:'#000000',
          100:'#070707'
        },
        primary: {  
          default:'#2260FF',
          100:'#809CFF'
        },
        secondary: '#CAD6FF',
        lightGray: {
          default: '#ECF1FF',
          100:'#ECF1FF'  
      }
    },
    fontFamily: {
      LS_Black: ["LeagueSpartan-Black", "sans-serif"],
      LS_Bold: ["LeagueSpartan-Bold", "sans-serif"],
      LS_EBold: ["LeagueSpartan-ExtraBold", "sans-serif"],
      LS_Light: ["LeagueSpartan-Light", "sans-serif"],
      LS_ELight: ["LeagueSpartan-ExtraLight", "sans-serif"],
      LS_Medium: ["LeagueSpartan-Medium", "sans-serif"],
      LS_Regular: ["LeagueSpartan-Regular", "sans-serif"],
      LS_SBold: ["LeagueSpartan-SemiBold", "sans-serif"],
      LS_Thin: ["LeagueSpartan-Thin", "sans-serif"],
    }
  },
  plugins: [],
}
}
