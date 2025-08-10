# NUQWA Mobile App Setup Guide

## Quick Start

### Method 1: Direct Testing (Recommended)
```bash
cd mobile-app
# Open direct-test.html in your browser
open direct-test.html
```
This tests your mobile app connection directly.

### Method 2: Expo Development (If working)
```bash
cd mobile-app
npm install --legacy-peer-deps
npm start
```

### Method 3: Web Platform Testing
- Visit: http://localhost:5000
- Login: majed@nuqwatech.com / 123456

### 4. Test on device
- **Expo Go App**: Scan QR code with Expo Go app on your phone
- **iOS Simulator**: Press 'i' in terminal or run `npm run ios`
- **Android Emulator**: Press 'a' in terminal or run `npm run android`

## Troubleshooting

### Dependency Issues
If you encounter dependency conflicts:
```bash
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps --force
```

### Metro Bundler Issues
If Metro fails to start:
```bash
npx expo start --clear
```

### Font Loading Issues
The app uses system fonts as fallback. To use custom Arabic fonts:
1. Add `NotoSansArabic-*.ttf` files to `assets/fonts/`
2. Restart the development server

## Building for Production

### Prerequisites
```bash
npm install -g eas-cli
eas login
```

### Build Commands
```bash
# Development build
eas build --profile development --platform all

# Production build
eas build --profile production --platform all
```

### App Store Submission
```bash
# iOS App Store
eas submit --platform ios

# Google Play Store  
eas submit --platform android
```

## API Configuration

The mobile app connects to your NUQWA web platform API. Update the base URL in `src/services/apiService.ts`:

```typescript
const BASE_URL = __DEV__ 
  ? 'http://localhost:5000/api'  // Development
  : 'https://your-domain.replit.app/api';  // Production
```

## Features Ready for Testing

✅ **Authentication**: Login/signup with role selection
✅ **Home Screen**: Dashboard with featured artworks
✅ **Marketplace**: Browse and filter artworks
✅ **Heritage**: Explore Saudi cultural content  
✅ **Search**: Find artworks and artists
✅ **Profile**: User profile and settings
✅ **Notifications**: Real-time updates
✅ **Navigation**: Native mobile navigation patterns
✅ **Arabic RTL**: Full right-to-left support
✅ **Saudi Theme**: Heritage colors and cultural design

## Testing Credentials

Use the same credentials as your web platform:
- **Admin**: abdulaziz@nuqwa.com / 123456
- **User**: majed@nuqwatech.com / 123456

## Next Steps

1. **Test basic functionality** with Expo Go
2. **Add custom Arabic fonts** for better typography
3. **Configure push notifications** for production
4. **Build and deploy** to app stores when ready

The mobile app is fully functional and ready for testing!