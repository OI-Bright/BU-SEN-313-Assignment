import { Platform } from "react-native";

const theme = {
  colors: {
    primary: "#1E5BB8",
    background: "#F2F4F8",
    surface: "#FFFFFF",
    text: "#222222",
    secondary: "#777777",
    buttonText: "#FFFFFF",
  },

  spacing: {
    small: 8,
    medium: 16,
    large: 24,
    extraLarge: 32,
  },

  fontSizes: {
    small: 14,
    medium: 16,
    large: 20,
    heading: 30,
  },

  borderRadius: {
    small: 8,
    medium: 12,
    large: 16,
  },

  shadows: Platform.select({
    ios: {
      shadowColor: "#000000",
      shadowOffset: {
        width: 0,
        height: 4,
      },
      shadowOpacity: 0.2,
      shadowRadius: 6,
    },

    android: {
      elevation: 6,
    },

    default: {},
  }),
};

export default theme;
