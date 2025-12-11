# React Native Project Notes

## 📁 Project Structure Overview

This is an Expo React Native project using **Expo Router** (file-based routing) and **TypeScript**.

---

## 🎯 Key Files You Asked About

### 1. `app/_layout.tsx` — Root Layout
**Purpose**: The root layout component that wraps your entire app.

**What it does**:
- Sets up the navigation structure using `Stack` from `expo-router`
- Provides theme support (dark/light mode) using `ThemeProvider`
- Configures the main navigation screens:
  - `(tabs)` - The tab navigation group
  - `modal` - A modal screen
- Manages the status bar appearance

**Key Features**:
- Uses `useColorScheme()` hook to detect system theme
- Wraps app with `ThemeProvider` for theme support
- Uses `Stack` navigator for screen management

**Code Structure**:
```typescript
- ThemeProvider: Provides dark/light theme
- Stack: Main navigation container
- StatusBar: Controls status bar appearance
```

---

### 2. `app/(tabs)/index.tsx` — Home Screen
**Purpose**: The main/home screen of your app (first tab).

**What it does**:
- Displays welcome message and app instructions
- Shows example of using React Native components
- Demonstrates:
  - `ParallaxScrollView` - Scrollable content with parallax effect
  - `ThemedText` and `ThemedView` - Theme-aware components
  - `Image` from `expo-image` - Optimized image component
  - `Link` from `expo-router` - Navigation links
  - `StyleSheet` - Styling

**Key Components Used**:
- `ParallaxScrollView` - Custom scrollable view
- `ThemedText` - Text that adapts to theme
- `ThemedView` - View that adapts to theme
- `HelloWave` - Animated component example
- `Link` - Navigation component

**Styling**:
- Uses `StyleSheet.create()` for styles
- Flexbox layout (default in React Native)

---

### 3. `app/(tabs)/explore.tsx` — Explore Screen
**Purpose**: The second tab screen showing app features and examples.

**What it does**:
- Displays information about the app's features
- Shows examples of:
  - File-based routing
  - Platform support (iOS, Android, Web)
  - Image handling
  - Theme support
  - Animations
- Uses `Collapsible` components for expandable sections

**Key Features Demonstrated**:
- Collapsible sections with `Collapsible` component
- External links with `ExternalLink` component
- Platform-specific code with `Platform.select()`
- Custom fonts from theme constants
- Image examples

---

### 4. `package.json` — Dependencies and Scripts
**Purpose**: Defines project dependencies and npm scripts.

**Scripts Available**:
- `npm start` - Start Expo development server
- `npm run ios` - Open in iOS simulator
- `npm run android` - Open in Android emulator
- `npm run web` - Open in web browser
- `npm run lint` - Run ESLint
- `npm run reset-project` - Reset to blank project

**Main Dependencies**:
- **Core**: `react`, `react-native`, `expo`
- **Routing**: `expo-router`, `@react-navigation/*`
- **UI**: `expo-image`, `expo-font`, `@expo/vector-icons`
- **Animations**: `react-native-reanimated`, `react-native-gesture-handler`
- **Utilities**: `expo-haptics`, `expo-linking`, `expo-status-bar`

**Dev Dependencies**:
- `typescript` - TypeScript compiler
- `@types/react` - React type definitions
- `eslint` - Code linting
- `eslint-config-expo` - Expo ESLint config

---

## 📂 Other Important Files & Directories

### `app/(tabs)/_layout.tsx` — Tab Navigation Layout
**Purpose**: Configures the bottom tab navigation.

**What it does**:
- Sets up tab bar with icons
- Defines tab screens (Home, Explore)
- Configures tab bar appearance
- Adds haptic feedback to tabs

**Tabs Configured**:
- `index` - Home tab (house icon)
- `explore` - Explore tab (paperplane icon)

---

### `app/modal.tsx` — Modal Screen
**Purpose**: Example modal screen that can be opened from anywhere.

**Usage**: Can be navigated to using `Link href="/modal"` or programmatic navigation.

---

### `app.json` — Expo Configuration
**Purpose**: Expo app configuration file.

**Key Settings**:
- App name, version, orientation
- Icon and splash screen settings
- Platform-specific settings (iOS, Android, Web)
- Plugins configuration
- Experiments (typed routes, React compiler)

**Important Properties**:
- `newArchEnabled: true` - Uses new React Native architecture
- `userInterfaceStyle: "automatic"` - Auto dark/light mode
- `typedRoutes: true` - Type-safe routing

---

### `tsconfig.json` — TypeScript Configuration
**Purpose**: TypeScript compiler settings.

**Key Features**:
- Extends Expo's base TypeScript config
- Strict mode enabled
- Path aliases: `@/*` maps to project root
- Includes all `.ts` and `.tsx` files

**Path Alias**:
- `@/` = project root (e.g., `@/components`, `@/hooks`)

---

### `components/` — Reusable Components
**Purpose**: Custom React components.

**Components**:
- `themed-text.tsx` - Theme-aware text component
- `themed-view.tsx` - Theme-aware view component
- `hello-wave.tsx` - Animated waving hand
- `parallax-scroll-view.tsx` - Scrollable view with parallax
- `external-link.tsx` - External link component
- `haptic-tab.tsx` - Tab with haptic feedback
- `ui/collapsible.tsx` - Expandable/collapsible section
- `ui/icon-symbol.tsx` - Icon component

---

### `hooks/` — Custom React Hooks
**Purpose**: Reusable React hooks.

**Hooks**:
- `use-color-scheme.ts` - Get current color scheme (dark/light)
- `use-color-scheme.web.ts` - Web-specific color scheme hook
- `use-theme-color.ts` - Get theme colors

---

### `constants/theme.ts` — Theme Constants
**Purpose**: Defines theme colors, fonts, and styling constants.

**Contains**:
- Color definitions for light/dark themes
- Font family definitions
- Theme configuration

---

### `assets/images/` — Image Assets
**Purpose**: Static image files.

**Images**:
- App icons (iOS, Android, web)
- Splash screen images
- Example images (React logo, etc.)
- Supports `@2x` and `@3x` for different screen densities

---

### `scripts/reset-project.js` — Reset Script
**Purpose**: Resets project to blank state.

**What it does**:
- Moves current `app/` directory to `app-example/`
- Creates a fresh blank `app/` directory
- Useful when you want to start from scratch

**Usage**: `npm run reset-project`

---

### `eslint.config.js` — ESLint Configuration
**Purpose**: Code linting rules and configuration.

**Uses**: Expo's ESLint config for React Native best practices.

---

### `expo-env.d.ts` — Expo Type Definitions
**Purpose**: TypeScript definitions for Expo environment.

**Auto-generated**: Don't edit manually.

---

## 🗂️ File-Based Routing (Expo Router)

### How It Works:
- Files in `app/` directory become routes
- `_layout.tsx` files define navigation structure
- Folders with parentheses `(tabs)` are route groups (not in URL)
- `index.tsx` is the default route for a folder

### Route Structure:
```
app/
├── _layout.tsx          → Root layout
├── (tabs)/              → Tab group (not in URL)
│   ├── _layout.tsx      → Tab navigator
│   ├── index.tsx        → / (Home tab)
│   └── explore.tsx      → /explore (Explore tab)
└── modal.tsx            → /modal (Modal screen)
```

### Navigation:
- Use `<Link href="/path">` for navigation
- Use `useRouter()` hook for programmatic navigation
- Routes are type-safe (with `typedRoutes: true`)

---

## 🎨 Styling in React Native

### StyleSheet API:
```typescript
const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
});
```

### Key Differences from Web:
- No CSS files - use StyleSheet or inline styles
- Flexbox is default (no `display: flex` needed)
- No `px` units - use numbers (pixels)
- Limited CSS properties (no hover, etc.)

---

## 🚀 Common Commands

```bash
# Start development server
npm start

# Run on iOS simulator
npm run ios

# Run on Android emulator
npm run android

# Run on web
npm run web

# Lint code
npm run lint

# Reset to blank project
npm run reset-project
```

---

## 📝 Development Tips

1. **Hot Reload**: Changes auto-reload (Fast Refresh)
2. **Developer Menu**: 
   - iOS: `Cmd + D`
   - Android: `Cmd + M`
   - Web: `F12`
3. **Path Aliases**: Use `@/` for imports (e.g., `@/components`)
4. **TypeScript**: All files are type-checked
5. **Theme Support**: Components adapt to dark/light mode automatically

---

## 🔗 Key Concepts

### Expo Router:
- File-based routing (like Next.js)
- Type-safe navigation
- Automatic code splitting

### React Native:
- Native components (View, Text, Image, etc.)
- Flexbox layout system
- Platform-specific code with `Platform.select()`

### TypeScript:
- Type safety
- Better IDE support
- Catches errors early

---

## 📚 Next Steps

1. Edit `app/(tabs)/index.tsx` to customize home screen
2. Create new screens in `app/` directory
3. Add new components in `components/` directory
4. Customize theme in `constants/theme.ts`
5. Add images to `assets/images/`

---

**Last Updated**: Project initialization
**Project Type**: Expo React Native with TypeScript
**Routing**: Expo Router (file-based)

