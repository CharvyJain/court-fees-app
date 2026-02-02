# Court Fees Calculator App

A dark-themed Android calculator app for calculating court fees using a tiered formula.

## Setup Instructions

1. **Install Dependencies**
   ```bash
   cd court-fees-app
   npm install
   ```

2. **Run on Your Phone (Development)**
   ```bash
   npx expo start
   ```
   - Install "Expo Go" app from Play Store on your Android phone
   - Scan the QR code that appears
   - The app will load on your phone

3. **Build APK (Production)**
   
   **Option A: Using EAS Build (Recommended)**
   ```bash
   npm install -g eas-cli
   eas login
   eas build --platform android --profile preview
   ```
   - Follow the prompts to create an Expo account (free)
   - The APK will be built in the cloud
   - Download link will be provided

   **Option B: Local Build**
   - Requires Android Studio installed
   - Run: `npx expo prebuild`
   - Run: `npx expo run:android`

## Features

- ✅ Dark aesthetic theme
- ✅ Real-time calculation (no submit button needed)
- ✅ Custom number keypad (0-9, Clear, Backspace)
- ✅ Integer-only input
- ✅ Tiered court fees formula implementation
- ✅ Professional header with advocate name

## App Structure

- `App.js` - Main application component
- `components/` - UI components (Header, InputField, OutputField, Keypad)
- `utils/calculator.js` - Court fees calculation logic
