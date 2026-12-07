import { Platform, StyleSheet, Text, View } from "react-native";

export default function Card() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Welcome to My App</Text>

        <Text style={styles.description}>
          Every great journey begins with a single step. Take your time, explore
          new opportunities, and keep learning something new every day.
        </Text>

        <Text style={styles.body}>
          This is an example of a card component in React Native. It contains a
          large heading, descriptive text, and a simple layout designed to
          demonstrate spacing, alignment, and platform-specific shadows.
        </Text>

        <Text style={styles.footer}>Thank you for visiting!</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F2F2F2",
    padding: 20,
  },

  card: {
    width: "100%",
    backgroundColor: "#FFFFFF",
    padding: 25,
    borderRadius: 15,

    ...Platform.select({
      ios: {
        shadowColor: "#000",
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
    }),
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    marginBottom: 15,
    textAlign: "center",
    color: "#222222",
  },

  description: {
    fontSize: 17,
    lineHeight: 25,
    marginBottom: 15,
    color: "#555555",
    textAlign: "center",
  },

  body: {
    fontSize: 15,
    lineHeight: 23,
    color: "#777777",
    marginBottom: 20,
  },

  footer: {
    fontSize: 14,
    fontWeight: "bold",
    textAlign: "center",
    color: "#1E5BB8",
  },
});
