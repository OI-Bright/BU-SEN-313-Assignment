import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

import theme from "./theme";

export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.heading}>Welcome!</Text>

        <Text style={styles.description}>
          Welcome to our application. Explore new opportunities, learn new
          things, and enjoy your experience with us.
        </Text>

        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Get Started</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    justifyContent: "center",
    alignItems: "center",
    padding: theme.spacing.large,
  },

  card: {
    width: "100%",
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.large,
    borderRadius: theme.borderRadius.large,
    ...theme.shadows,
  },

  heading: {
    fontSize: theme.fontSizes.heading,
    fontWeight: "bold",
    color: theme.colors.text,
    marginBottom: theme.spacing.medium,
    textAlign: "center",
  },

  description: {
    fontSize: theme.fontSizes.medium,
    color: theme.colors.secondary,
    lineHeight: 24,
    marginBottom: theme.spacing.large,
    textAlign: "center",
  },

  button: {
    backgroundColor: theme.colors.primary,
    padding: theme.spacing.medium,
    borderRadius: theme.borderRadius.medium,
    alignItems: "center",
  },

  buttonText: {
    color: theme.colors.buttonText,
    fontSize: theme.fontSizes.medium,
    fontWeight: "bold",
  },
});
