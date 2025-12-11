# React Native Learning Guide - Step by Step

## Step 1: Prerequisites

Before starting with React Native, make sure you have:

- **Node.js** (v18 or newer) - [Download here](https://nodejs.org/)
- **npm** or **yarn** package manager (comes with Node.js)
- Basic knowledge of:
  - JavaScript (ES6+)
  - React fundamentals (components, props, state, hooks)
  - HTML/CSS concepts

## Step 2: Choose Your Development Environment

### Option A: Expo (Recommended for Beginners)
- **Pros**: Easier setup, no native code needed, hot reload, easy testing on physical devices
- **Best for**: Learning, prototyping, apps that don't need native modules

### Option B: React Native CLI
- **Pros**: Full control, access to all native modules
- **Best for**: Production apps, when you need specific native functionality

## Step 3: Install Development Tools

### For Expo:
```bash
npm install -g expo-cli
# or
npm install -g @expo/cli
```

### For React Native CLI:
- **macOS**: Install Xcode from App Store
- **Windows/Linux**: Install Android Studio
- Install React Native CLI:
```bash
npm install -g react-native-cli
```

## Step 4: Create Your First Project

### Using Expo:
```bash
npx create-expo-app MyFirstApp
cd MyFirstApp
npm start
```

### Using React Native CLI:
```bash
npx react-native@latest init MyFirstApp
cd MyFirstApp
npm start
```

## Step 5: Understand Project Structure

Key files and folders:
- `App.js` / `App.tsx` - Main entry point
- `package.json` - Dependencies and scripts
- `node_modules/` - Installed packages
- `android/` / `ios/` - Native code (CLI only)

## Step 6: Learn Core Concepts

### 6.1 Components
- Functional components (recommended)
- Class components (legacy)
- Component lifecycle

### 6.2 Core Components
Learn these essential React Native components:
- `View` - Container (like `<div>`)
- `Text` - Text display (like `<p>` or `<span>`)
- `Image` - Images
- `ScrollView` - Scrollable content
- `TextInput` - User input
- `Button` - Buttons
- `TouchableOpacity` - Touchable elements
- `FlatList` - Efficient lists

### 6.3 Styling
- StyleSheet API
- Flexbox layout (default)
- Platform-specific styles
- Responsive design

### 6.4 Navigation
- React Navigation (most popular)
- Stack Navigator
- Tab Navigator
- Drawer Navigator

### 6.5 State Management
- useState hook
- useEffect hook
- Context API
- Redux (for complex apps)

## Step 7: Practice Projects (In Order)

1. **Hello World** - Display text
2. **Counter App** - Learn state management
3. **Todo List** - CRUD operations, lists
4. **Weather App** - API calls, async operations
5. **Navigation App** - Multiple screens
6. **Form App** - User input, validation
7. **Image Gallery** - Working with images
8. **Chat App** - Real-time features

## Step 8: Testing Your App

### Expo:
- Use Expo Go app on your phone
- Scan QR code from terminal
- Or use iOS Simulator / Android Emulator

### React Native CLI:
- iOS: `npm run ios` (macOS only)
- Android: `npm run android`

## Step 9: Learn Advanced Topics

- Native modules
- Platform-specific code
- Performance optimization
- Debugging tools
- Building for production
- App store deployment

## Step 10: Resources

### Official Documentation
- [React Native Docs](https://reactnative.dev/)
- [Expo Docs](https://docs.expo.dev/)

### Learning Resources
- React Native official tutorial
- YouTube tutorials
- Online courses (Udemy, Coursera)
- React Native community

## Quick Start Command

For Expo (recommended for learning):
```bash
npx create-expo-app@latest MyFirstApp
cd MyFirstApp
npm start
```

Then:
1. Install Expo Go on your phone
2. Scan the QR code
3. Start coding!

## Next Steps

1. Set up your development environment
2. Create your first project
3. Modify `App.js` to see changes
4. Build a simple counter app
5. Gradually add more features

---

**Tip**: Start with Expo for easier learning, then move to React Native CLI when you need more control!

