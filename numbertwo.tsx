import { Ionicons } from "@expo/vector-icons";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";

export default function App() {
  return (
    <View style={styles.screen}>
      {/* head */}
      <View style={styles.head}>
        <Text style={styles.headText}>
          Mobile application assinment: Implementing a simple app with flexbox.
        </Text>
      </View>

      {/* images */}
      <View style={styles.imagesBox}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <Image
            source={require("../../assets/IMG_20251022_170057_433.jpg")}
            style={styles.img}
          />
          <Image
            source={require("../../assets/IMG_20251022_170045_526.jpg")}
            style={styles.img}
          />
          <Image
            source={require("../../assets/IMG_20251022_170356_545.jpg")}
            style={styles.img}
          />
        </ScrollView>
      </View>

      {/* bottom icons and text */}
      <View style={styles.bottom}>
        <View style={styles.btn}>
          <Ionicons name="home-outline" size={24} color="black" />
          <Text style={styles.label}>Home</Text>
        </View>
        <View style={styles.btn}>
          <Ionicons name="flash-outline" size={24} color="black" />
          <Text style={styles.label}>Energy</Text>
        </View>
        <View style={styles.btn}>
          <Ionicons name="trending-up-outline" size={24} color="black" />
          <Text style={styles.label}>Invest</Text>
        </View>
        <View style={styles.btn}>
          <Ionicons name="newspaper-outline" size={24} color="black" />
          <Text style={styles.label}>Feed</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "white",
  },
  head: {
    backgroundColor: "black",
    padding: 15,
    marginTop: 30,
    marginLeft: 20,
    marginRight: 20,
    borderRadius: 10,
  },
  headText: {
    color: "white",
    fontSize: 20,
  },
  imagesBox: {
    flex: 1,
    paddingTop: 10,
    paddingBottom: 24, // leaves space just above the bottom navbar
  },
  scrollContent: {
    alignItems: "center",
    paddingHorizontal: 10,
  },
  img: {
    width: 240,
    height: "100%",
    resizeMode: "contain",
    marginRight: 12,
  },
  bottom: {
    flexDirection: "row",
    borderTopWidth: 1,
    borderColor: "gray",
    paddingVertical: 10,
  },
  btn: {
    flex: 1,
    alignItems: "center",
  },
  label: {
    fontSize: 12,
  },
});
