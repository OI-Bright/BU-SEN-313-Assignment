import { FlatList, StyleSheet, Text, View } from "react-native";

const data = Array.from({ length: 1000 }, (_, index) => ({
  id: index.toString(),
  name: `Item ${index + 1}`,
}));

export default function App() {
  return (
    <FlatList
      data={data}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <View style={styles.item}>
          <Text>{item.name}</Text>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  item: {
    padding: 20,
    margin: 5,
    backgroundColor: "#e5e5e5",
    borderRadius: 8,
  },
});
