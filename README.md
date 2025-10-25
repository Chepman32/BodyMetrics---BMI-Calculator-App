# BodyMetrics - BMI Calculator App

![BodyMetrics Logo](https://img.shields.io/badge/BodyMetrics-v1.0.0-6C63FF)
![React Native](https://img.shields.io/badge/React%20Native-0.73-61DAFB)
![Platform](https://img.shields.io/badge/Platform-iOS-000000)
![License](https://img.shields.io/badge/License-MIT-green)

A production-ready, gesture-driven BMI calculator application that provides comprehensive body metrics analysis with stunning visual animations and an intuitive user interface.

## ✨ Features

### Core Features
- 📊 **Instant BMI Calculation** - Calculate your BMI with metric or imperial units
- 📈 **Historical Tracking** - Track your BMI journey over time
- 💡 **Personalized Insights** - Get AI-powered health recommendations
- 🎨 **Beautiful Animations** - Smooth, physics-based animations with Reanimated & Skia
- 🌙 **Dark Mode** - Full dark mode support with auto-detection
- 🔒 **100% Offline** - Works completely offline with encrypted local storage
- ♿ **Accessibility** - Full VoiceOver support and Dynamic Type

### Premium Features
- 📊 **Unlimited History** - Store all your calculations forever
- 📈 **Advanced Analytics** - Detailed trend analysis and predictions
- ☁️ **Cloud Backup** - Sync across devices (coming soon)
- 🎨 **Custom Themes** - Multiple color schemes
- 📄 **Export Reports** - Generate PDF reports with charts
- 🚫 **Ad-Free** - Enjoy without interruptions

## 🛠️ Technology Stack

- **Framework:** React Native 0.73+
- **Animation:** React Native Reanimated 3.x, React Native Skia
- **State Management:** Zustand
- **Navigation:** React Navigation 6.x
- **Storage:** AsyncStorage with encryption
- **Gestures:** React Native Gesture Handler 2.x
- **IAP:** React Native IAP (In-App Purchases)

## 📋 Prerequisites

- Node.js >= 18
- npm or yarn
- Xcode 14+ (for iOS)
- CocoaPods (for iOS)
- Android Studio (for Android)

## 🚀 Installation

### 1. Clone the repository

```bash
git clone https://github.com/yourusername/BodyMetrics---BMI-Calculator-App.git
cd BodyMetrics---BMI-Calculator-App
```

### 2. Install dependencies

```bash
npm install
# or
yarn install
```

### 3. Install iOS dependencies (iOS only)

```bash
cd ios
pod install
cd ..
```

### 4. Run the app

#### iOS
```bash
npm run ios
# or
yarn ios
```

#### Android
```bash
npm run android
# or
yarn android
```

## 📁 Project Structure

```
BodyMetrics/
├── src/
│   ├── components/          # Reusable components
│   │   ├── animated/        # Animated components (Button, Card, etc.)
│   │   ├── calculator/      # Calculator-specific components
│   │   └── common/          # Common UI components
│   ├── screens/             # Screen components
│   │   ├── splash/          # Splash screen with animations
│   │   ├── onboarding/      # Onboarding flow
│   │   ├── calculator/      # Main calculator screen
│   │   ├── history/         # BMI history
│   │   ├── insights/        # Analytics and insights
│   │   ├── settings/        # App settings
│   │   └── premium/         # Premium/IAP screen
│   ├── navigation/          # React Navigation setup
│   ├── store/               # Zustand state management
│   │   ├── userStore.js     # User profile state
│   │   ├── bmiStore.js      # BMI data state
│   │   ├── settingsStore.js # App settings state
│   │   └── premiumStore.js  # Premium features state
│   ├── utils/               # Utility functions
│   │   ├── calculations.js  # BMI calculations
│   │   ├── formatters.js    # Data formatters
│   │   └── validators.js    # Input validators
│   └── constants/           # App constants
│       ├── colors.js        # Color palette
│       ├── typography.js    # Typography styles
│       ├── metrics.js       # Spacing & dimensions
│       └── animations.js    # Animation configs
├── App.js                   # App entry point
├── index.js                 # Root file
└── package.json             # Dependencies
```

## 🎨 Design System

### Color Palette

#### Light Mode
- Primary: `#6C63FF` (Vibrant Purple)
- Secondary: `#4ECDC4` (Turquoise)
- Success: `#2ECC71` (Green)
- Warning: `#F39C12` (Orange)
- Danger: `#E74C3C` (Red)

#### Dark Mode
- Primary: `#8B7FFF` (Lighter Purple)
- Secondary: `#6EDCD4` (Lighter Turquoise)
- Success: `#3EDD81`
- Warning: `#FDB42F`
- Danger: `#FF6B6B`

### Typography
- **Headings:** SF Pro Display (iOS native)
- **Body:** SF Pro Text
- **Numbers:** SF Pro Rounded

### Spacing
Base unit: 8px
Scale: 4, 8, 12, 16, 24, 32, 48, 64, 96px

## 🧮 BMI Calculation

### Formula
```
BMI = weight (kg) / (height (m))²
BMI = (weight (lb) / (height (in))²) × 703
```

### Categories
- **Underweight:** BMI < 18.5
- **Normal:** 18.5 ≤ BMI < 25
- **Overweight:** 25 ≤ BMI < 30
- **Obese:** BMI ≥ 30

## 🔐 Data & Privacy

- All data is stored locally on the device
- Sensitive data is encrypted using react-native-encrypted-storage
- No data is sent to external servers (100% offline)
- Premium features include optional cloud backup

## 🧪 Testing

### Run unit tests
```bash
npm test
# or
yarn test
```

### Run tests with coverage
```bash
npm test -- --coverage
# or
yarn test --coverage
```

## 📱 Features Breakdown

### Splash Screen
- Physics-based particle animation using Skia
- Smooth logo reveal
- Adaptive performance based on device capability

### Onboarding
- 3 gesture-driven screens
- Swipe navigation with parallax effects
- Skip option available

### Calculator Screen
- Height & Weight input with custom pickers
- Unit conversion (Metric ↔ Imperial)
- Real-time BMI calculation
- Animated result display with gauge
- Category-based color coding

### History Screen
- Timeline, Chart, and List views
- Swipe actions (edit, delete)
- Trend indicators
- Filter and search capabilities

### Insights Screen
- Current status with trend analysis
- 7-day moving average
- 30-day BMI prediction (Premium)
- Personalized recommendations

### Settings Screen
- Theme selection (Light/Dark/Auto)
- Unit preferences
- Notification settings
- Data export/import
- Premium management

### Premium Screen
- Feature showcase
- Flexible pricing (Monthly/Annual/Lifetime)
- In-app purchase integration
- Restore purchases

## 🎭 Animations

All animations are built with React Native Reanimated 3.x for 60fps performance:

- **Micro-interactions:** 150-200ms
- **Transitions:** 300-400ms
- **Complex animations:** 500-800ms
- **Spring physics:** Natural, bouncy animations

## ♿ Accessibility

- Full VoiceOver support
- Dynamic Type support
- WCAG AA contrast compliance
- Large touch targets (44x44 points minimum)
- Reduce Motion support

## 🔄 State Management

Using Zustand for lightweight, performant state management:

- **userStore:** User profile and preferences
- **bmiStore:** BMI history and calculations
- **settingsStore:** App settings and theme
- **premiumStore:** Premium features and IAP

## 📦 Build & Release

### iOS
```bash
# Build for release
npx react-native run-ios --configuration Release
```

### Android
```bash
# Build release APK
cd android
./gradlew assembleRelease
```

## 🐛 Troubleshooting

### Common Issues

1. **Metro bundler issues**
```bash
npm start -- --reset-cache
```

2. **iOS build fails**
```bash
cd ios
pod deintegrate
pod install
cd ..
```

3. **Android build fails**
```bash
cd android
./gradlew clean
cd ..
```

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Authors

- **Your Name** - *Initial work*

## 🙏 Acknowledgments

- React Native community
- Reanimated & Skia teams
- Design inspiration from health & fitness apps

## 📞 Support

For support, email support@bodymetrics.app or open an issue on GitHub.

## 🗺️ Roadmap

### Phase 2 (Coming Soon)
- [ ] Apple Health integration
- [ ] Body fat percentage calculator
- [ ] Goal setting and tracking
- [ ] Home screen widgets
- [ ] Apple Watch app

### Phase 3 (Future)
- [ ] Social features
- [ ] AI-powered insights
- [ ] Professional mode
- [ ] Advanced analytics

---

**Made with ❤️ using React Native**
