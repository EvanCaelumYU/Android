
# Premium Mobile Home Screen

This project is a React + Vite mobile UI wrapped with Capacitor Android.

## Run Web Preview

```powershell
npm install
npm run dev
```

## Build Android APK

Run from the project root:

```powershell
npm install
npm run build
npx cap sync android
cd android
.\gradlew.bat :app:assembleDebug --no-daemon
```

The debug APK will be generated at:

```text
android\app\build\outputs\apk\debug\app-debug.apk
```

## Open In Android Studio

```powershell
npm install
npm run build
npx cap sync android
npx cap open android
```

If Gradle fails because the local Java version is too new, set Android Studio's Gradle JDK to the bundled Embedded JDK / JBR.
