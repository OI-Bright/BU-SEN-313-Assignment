# Platform-Specific Card Shadow in React Native

## 1. Introduction

This project demonstrates how to create a card component with platform-specific shadows in React Native, ensuring that the card displays correctly on both iOS and Android.

## 2. Implementation

React Native uses different properties for shadows on each platform:

- **iOS:** Uses `shadowColor`, `shadowOffset`, `shadowOpacity` and `shadowRadius`.
- **Android:** Uses the `elevation` property to create shadows.

The `Platform` module was used to detect the operating system and apply the appropriate styling.

## 3. Testing

The card component was tested on:

- An iOS simulator.
- An Android emulator.

The tests confirmed that the shadow appearance was adapted to each platform.

## 4. Conclusion

Platform-specific styling helps maintain a consistent user interface across different operating systems. Using `Platform.OS` allows developers to apply the appropriate shadow properties for iOS and Android.
