import 'dotenv/config';

export default {
  expo: {
    name: "نقوة - NUQWA",
    slug: "nuqwa-mobile",
    version: "1.0.0",
    orientation: "portrait",
    icon: "./assets/icon.png",
    userInterfaceStyle: "light",
    splash: {
      image: "./assets/splash.png",
      resizeMode: "contain",
      backgroundColor: "#1DB584"
    },
    assetBundlePatterns: ["**/*"],
    ios: {
      supportsTablet: true,
      bundleIdentifier: "com.nuqwa.mobile",
      buildNumber: "1.0.0"
    },
    android: {
      adaptiveIcon: {
        foregroundImage: "./assets/adaptive-icon.png",
        backgroundColor: "#1DB584"
      },
      package: "com.nuqwa.mobile",
      versionCode: 1
    },
    extra: {
      eas: {
        projectId: process.env.EXPO_PROJECT_ID || "cce4eb88-f618-4419-b1f4-c250be7019f4"
      },
      apiUrl: process.env.EXPO_PUBLIC_API_URL || "http://localhost:5000/api"
    },
    owner: process.env.EXPO_OWNER || "nuqwa-tech",
    runtimeVersion: "1.0.0"
  }
};