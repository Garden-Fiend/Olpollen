import { StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View>
      <View
        style={{
          backgroundColor: "yellow",
          padding: 20,
          marginTop: 40,
        }}
      >
        <Text style={{ alignSelf: "center", fontSize: 20 }}>OLPOLLEN</Text>
      </View>

      <View
        style={{
          flexDirection: "row",
          gap: 10,
          alignContent: "center",
          marginTop: 10,
        }}
      >
        <View style={styles.card}>
          <Text>Flower One</Text>
        </View>

        <View style={styles.card}>
          <Text>Flower Two</Text>
        </View>

        <View style={styles.card}>
          <Text>Flower Two</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  card: {
    padding: 30,
    borderWidth: 4,
    borderRadius: 30,
  },
});
