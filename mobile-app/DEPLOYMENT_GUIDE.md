# 🚀 NUQWA Mobile App - Complete Deployment Guide

## Prerequisites for App Store Deployment

### Required Accounts:
1. **Apple Developer Account** ($99/year) - For iOS App Store
2. **Google Play Console Account** ($25 one-time) - For Android Play Store
3. **EAS Account** - Free tier available, paid for more builds

## Step-by-Step Deployment Process

### 1. Initial Setup (One-time only)
```bash
# Login to EAS (required for deployment)
cd mobile-app
npx eas login

# Configure your app for stores
npx eas build:configure
```

### 2. iOS App Store Deployment

#### Build for iOS:
```bash
cd mobile-app
eas build --platform ios --profile production
```

#### Submit to App Store:
```bash
cd mobile-app
eas submit --platform ios
```

**What this does:**
- Creates a production iOS build (.ipa file)
- Uploads to Apple App Store Connect
- Starts the App Store review process

### 3. Google Play Store Deployment

#### Build for Android:
```bash
cd mobile-app
eas build --platform android --profile production
```

#### Submit to Play Store:
```bash
cd mobile-app
eas submit --platform android
```

**What this does:**
- Creates a production Android build (.aab file)
- Uploads to Google Play Console
- Prepares for Play Store release

### 4. Web Deployment (Optional)

#### Export for Web:
```bash
cd mobile-app
npx expo export --platform web
```

#### Deploy Web Version:
```bash
cd mobile-app
eas deploy
```

## Build Configuration Options

### Production Build (Recommended):
```bash
# iOS Production
eas build --platform ios --profile production

# Android Production  
eas build --platform android --profile production

# Both platforms
eas build --platform all --profile production
```

### Development Build (For Testing):
```bash
# iOS Development
eas build --platform ios --profile development

# Android Development
eas build --platform android --profile development
```

## App Store Requirements

### iOS App Store:
- Valid Apple Developer account
- App Store Connect configured
- App icons, screenshots, descriptions ready
- Privacy policy and terms of service

### Google Play Store:
- Google Play Developer account
- Store listing prepared
- App icons, screenshots, descriptions ready
- Privacy policy required

## Current App Configuration

Your NUQWA app is configured with:
- **Bundle ID**: com.nuqwa.app
- **App Name**: نقوة NUQWA
- **Version**: 1.0.0
- **Project ID**: cce4eb88-f618-4419-b1f4-c250be7019f4

## Estimated Timeline

### First Deployment:
- **iOS Build**: 10-20 minutes
- **Android Build**: 10-15 minutes
- **iOS Review**: 1-7 days
- **Android Review**: 2-3 days

### Updates:
- **Build Time**: 5-15 minutes
- **Review Time**: 1-3 days (faster for updates)

## Cost Breakdown

### Required Costs:
- **Apple Developer**: $99/year
- **Google Play**: $25 one-time
- **EAS Builds**: Free tier (10 builds/month), $29/month for unlimited

### Optional:
- **Custom Domain**: $10-50/year
- **EAS Submit**: Free with paid plans

## Next Steps

1. **Test thoroughly** with Expo Go using QR code
2. **Create developer accounts** (Apple/Google)
3. **Prepare store assets** (icons, screenshots, descriptions)
4. **Run your first build** with the commands above
5. **Submit for review** once builds complete

Your NUQWA app is ready for professional deployment to both iOS and Android app stores!