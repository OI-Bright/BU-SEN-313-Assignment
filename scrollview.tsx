import { ScrollView, StyleSheet, Text, View } from "react-native";

const data = Array.from({ length: 1000 }, (_, index) => ({
  id: index.toString(),
  name: `Item ${index + 1}`,
}));

export default function App() {
  return (
    <ScrollView style={styles.container}>
      {data.map((item) => (
        <View key={item.id} style={styles.item}>
          <Text>{item.name}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  item: {
    padding: 20,
    margin: 5,
    backgroundColor: "#e5e5e5",
    borderRadius: 8,
  },
});
