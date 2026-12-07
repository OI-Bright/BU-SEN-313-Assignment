import { router } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.item}
        onPress={() => router.push("/flatlist")}
      >
        <Text style={styles.text}>1. Flat list</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.item}
        onPress={() => router.push("/scrollview")}
      >
        <Text style={styles.text}>2. Scroll view</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.item}
        onPress={() => router.push("/numbertwo")}
      >
        <Text style={styles.text}>3. Number two</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.item}
        onPress={() => router.push("/numberthree")}
      >
        <Text style={styles.text}>4. Number three</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.item}
        onPress={() => router.push("/numberfour")}
      >
        <Text style={styles.text}>5. Number four</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
    gap: 15,
  },

  item: {
    backgroundColor: "#eeeeee",
    padding: 20,
    borderRadius: 10,
  },

  text: {
    fontSize: 18,
    color: "#222222",
  },
});
