# PsyCare: mobile app

Mobile app where patients book appointments with doctors, and both follow them in one place. Built during my internship at Proxym-IT.

The API is in [PsyCare-backend](https://github.com/RamezSaafi/PsyCare-backend).

## What it does

- **Sign up and log in** as a patient or a doctor
- **Find a doctor** and book an appointment
- **Follow appointments:** upcoming, confirmed and cancelled
- **Profile** with a picture

Not finished: the chat tab is a placeholder, and the confirm and cancel icons are not connected yet (the API already supports both).

## Built with

React Native · Expo 51 · Expo Router · NativeWind (Tailwind CSS) · Axios

## Run it

Start the API first, then:

```
npm install
npx expo start
```

The app calls `http://10.0.2.2:8085`, which is your computer as seen from the Android emulator. For a real phone, change the address in `api/apiManager.js`.
