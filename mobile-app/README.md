# نقوة - NUQWA Mobile App

A native mobile application for the Saudi digital art and heritage platform, built with React Native and Expo.

## 🚀 Features

### Core Features
- **Authentic Saudi Art Marketplace**: Browse and purchase original Saudi artworks
- **Heritage Preservation**: Explore and learn about Saudi cultural heritage
- **Artist Profiles**: Discover talented Saudi artists and their collections
- **Real-time Notifications**: Stay updated with likes, comments, and new artworks
- **Advanced Search**: Find artworks by category, artist, or style
- **Secure Authentication**: Login with email/password or Google OAuth

### Mobile-Specific Features
- **Native Performance**: Optimized for iOS and Android devices
- **Offline Support**: Cache content for offline browsing
- **Push Notifications**: Real-time updates even when app is closed
- **Camera Integration**: Upload artworks directly from camera
- **Location Services**: Discover local artists and events
- **Native Sharing**: Share artworks across social platforms
- **Biometric Authentication**: Secure login with fingerprint/Face ID

## 🏗️ Technical Architecture

### Frontend
- **React Native**: Cross-platform mobile development
- **Expo**: Development and deployment platform
- **React Navigation**: Native navigation patterns
- **React Query**: Server state management and caching
- **React Native Paper**: Material Design components
- **Expo Vector Icons**: Comprehensive icon library

### Authentication & Security
- **Expo Auth Session**: OAuth integration
- **Expo Secure Store**: Encrypted local storage
- **JWT Tokens**: Secure API authentication
- **Biometric Authentication**: Native security features

### Device Features
- **Expo Camera**: Native camera integration
- **Expo Image Picker**: Gallery and camera access
- **Expo Notifications**: Push notification support
- **Expo Location**: GPS and location services
- **Expo Font**: Custom Arabic typography

## 📱 Platform Support

### iOS Features
- **Native iOS UI**: Follows iOS design guidelines
- **Face ID/Touch ID**: Biometric authentication
- **iOS Notifications**: APNs integration
- **App Store Ready**: Configured for App Store submission

### Android Features
- **Material Design**: Google's design system
- **Fingerprint Auth**: Android biometric support
- **Firebase Notifications**: FCM integration
- **Google Play Ready**: Configured for Play Store submission

## 🌟 User Experience

### Arabic-First Design
- **RTL Support**: Right-to-left layout for Arabic text
- **Noto Sans Arabic**: Authentic Arabic typography
- **Cultural Colors**: Heritage Teal (#1DB584) and Desert Clay (#CD8B7A)
- **Saudi Cultural Elements**: Traditional patterns and motifs

### Performance Optimizations
- **Image Optimization**: Lazy loading and caching
- **Bundle Splitting**: Reduced app size
- **Memory Management**: Efficient resource usage
- **Smooth Animations**: 60 FPS interactions

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- Expo CLI
- iOS Simulator (for iOS development)
- Android Studio (for Android development)

### Installation

1. **Clone the repository**
   ```bash
   cd mobile-app
   npm install
   ```

2. **Start the development server**
   ```bash
   npm start
   ```

3. **Run on device/simulator**
   ```bash
   # iOS
   npm run ios
   
   # Android  
   npm run android
   
   # Web (for testing)
   npm run web
   ```

### Environment Variables
Create `.env` file in the mobile-app directory:
```env
API_BASE_URL=https://your-api-url.com
GOOGLE_CLIENT_ID=your-google-client-id
```

## 📦 Building & Deployment

### Development Build
```bash
eas build --profile development --platform all
```

### Production Build
```bash
# iOS App Store
eas build --profile production --platform ios

# Google Play Store
eas build --profile production --platform android
```

### App Store Submission
```bash
# iOS
eas submit --platform ios

# Android
eas submit --platform android
```

## 🔧 Configuration

### App Configuration (app.json)
- **Bundle Identifiers**: iOS and Android package names
- **Permissions**: Camera, location, notifications
- **Icons & Splash**: Brand assets
- **Build Settings**: Platform-specific configurations

### Navigation Structure
```
App
├── Auth Stack (Login/SignUp)
└── Main Stack
    ├── Tab Navigator
    │   ├── Home
    │   ├── Marketplace
    │   ├── Heritage
    │   ├── Search
    │   └── Profile
    └── Modal Stack
        ├── ArtworkDetail
        ├── Notifications
        └── Settings
```

## 🎨 Design System

### Colors
- **Primary**: Heritage Teal (#1DB584)
- **Secondary**: Desert Clay (#CD8B7A)
- **Accent**: Digital Turquoise (#2DD4BF)
- **Background**: Light Gray (#F8FAFC)

### Typography
- **Headers**: Noto Sans Arabic Bold
- **Body**: Noto Sans Arabic Regular
- **UI Elements**: Noto Sans Arabic Medium

### Spacing
- **XS**: 4px
- **SM**: 8px  
- **MD**: 16px
- **LG**: 24px
- **XL**: 32px
- **XXL**: 48px

## 🔐 Security Features

### Data Protection
- **Encrypted Storage**: Sensitive data encrypted at rest
- **Secure API Communication**: HTTPS with certificate pinning
- **Token Management**: Secure JWT storage and refresh
- **Biometric Protection**: Optional biometric app lock

### Privacy Compliance
- **GDPR Compliance**: European privacy regulations
- **Saudi Data Protection**: Local privacy laws
- **User Consent**: Clear permission requests
- **Data Minimization**: Only collect necessary data

## 📊 Analytics & Monitoring

### Performance Monitoring
- **Crash Reporting**: Real-time error tracking
- **Performance Metrics**: App speed and responsiveness
- **User Analytics**: Usage patterns and behaviors
- **Network Monitoring**: API response times

### Business Metrics
- **User Engagement**: Time spent, screens viewed
- **Conversion Tracking**: Registration to purchase funnel
- **Content Performance**: Most viewed artworks and artists
- **Revenue Analytics**: Sales and commission tracking

## 🌐 Internationalization

### Supported Languages
- **Arabic**: Primary language with RTL support
- **English**: Secondary language for international users

### Cultural Adaptations
- **Date Formats**: Hijri and Gregorian calendars
- **Currency**: Saudi Riyal (SAR) formatting
- **Number Systems**: Arabic-Indic numerals option
- **Cultural Context**: Saudi-specific content and references

## 🤝 Contributing

This mobile app is part of the NUQWA platform ecosystem. For contribution guidelines and development standards, please refer to the main project documentation.

## 📄 License

Copyright © 2025 NUQWA Platform. All rights reserved.

---

**NUQWA Mobile** - Bringing Saudi art and heritage to your mobile device 🎨📱