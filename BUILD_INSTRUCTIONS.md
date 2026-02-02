# How to Build Your Court Fees Calculator APK

## Step 1: Install Dependencies

Open PowerShell and navigate to the project folder:

```powershell
cd C:\Users\CJ\.gemini\antigravity\scratch\court-fees-app
npm install
```

This will install all required packages (may take a few minutes).

## Step 2: Test the App (Optional but Recommended)

Before building the APK, test the app on your phone:

```powershell
npx expo start
```

- Install "Expo Go" app from Google Play Store on your Android phone
- Scan the QR code that appears in your terminal
- The app will load on your phone - test all features!
- Press `Ctrl+C` in PowerShell to stop the server when done

## Step 3: Build the APK

### Option A: EAS Build (Recommended - Easiest)

1. **Create a free Expo account** at https://expo.dev

2. **Login to EAS:**
   ```powershell
   npx eas-cli login
   ```
   Enter your Expo credentials

3. **Configure the build:**
   ```powershell
   npx eas build:configure
   ```
   Press Enter to accept defaults

4. **Build the APK:**
   ```powershell
   npx eas build --platform android --profile preview
   ```
   
5. **Wait for the build** (takes 5-15 minutes)
   - The build happens in the cloud
   - You'll get a link to download the APK when it's done
   
6. **Download and install:**
   - Click the link to download the APK to your phone
   - Install it (you may need to allow "Install from unknown sources")

### Option B: Local Build (Requires Android Studio)

Only use this if you have Android Studio installed:

```powershell
npx expo prebuild
npx expo run:android
```

The APK will be in: `android/app/build/outputs/apk/debug/app-debug.apk`

## Troubleshooting

**"Command not found" errors:**
- Make sure you're in the correct folder: `C:\Users\CJ\.gemini\antigravity\scratch\court-fees-app`
- Restart PowerShell after installing Node.js

**Build fails:**
- Make sure you have an active internet connection
- Try running `npm install` again
- Check that you're logged into EAS: `npx eas-cli whoami`

**App crashes on phone:**
- Make sure you're using Android 5.0 or higher
- Check that all dependencies installed correctly

## Next Steps After Building

1. Transfer the APK to your phone
2. Enable "Install from unknown sources" in Android settings
3. Install the APK
4. Open "Court Fees" app
5. Test the calculator with different values!

## Formula Test Cases

Try these values to verify the calculator works:
- Input: 50 → Output: ₹ 6.00
- Input: 100 → Output: ₹ 12.00
- Input: 500 → Output: ₹ 56.00
- Input: 1000 → Output: ₹ 111.00
- Input: 5000 → Output: ₹ 411.00
