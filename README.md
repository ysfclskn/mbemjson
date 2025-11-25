# Ramazan Alfabesi

Ramazan Alfabesi is a React Native (Expo) app designed to track daily goals during Ramadan.

## Features
- **30 Days of Goals**: A-Z + 4 extra days.
- **Goal Tracking**: Check off daily goals.
- **Badge System**: Earn badges for completing all goals in a day.
- **Persistence**: Progress is saved locally.
- **Ramadan Theme**: Purple and Gold aesthetic.

## Setup & Running

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Run the App**:
   ```bash
   npx expo start
   ```
   *Note: If you encounter issues with Lottie on web, ensure `@lottiefiles/dotlottie-react` is installed.*

   - Press `i` for iOS Simulator.
   - Press `a` for Android Emulator.
   - Press `w` for Web.
   - Scan QR code with Expo Go on physical device.

## Project Structure
- `src/app`: Screens and Navigation (Expo Router).
- `src/components`: Reusable UI components.
- `src/hooks`: Logic and State Management.
- `src/services`: Storage service.
- `src/data`: Static data (`alphabet.json`).
- `src/types`: TypeScript definitions.

## Editing Data
To modify the goals or days, edit `src/data/alphabet.json`.
The structure is:
```json
{
  "alphabet": [
    {
      "letter": "A",
      "day": 1,
      "goals": ["Goal 1", "Goal 2", "Goal 3"]
    },
    ...
  ]
}
```

## Building for Production
To build the app using EAS Build:
1. Install EAS CLI: `npm install -g eas-cli`
2. Login: `eas login`
3. Configure: `eas build:configure`
4. Build: `eas build -p android` or `eas build -p ios`
