import { useRouter } from "expo-router";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function Index() {
  const router = useRouter();
  const screens = [
    {
      route: "/basicAnimation",
      name: "Basic Animation",
    },
    {
      route: "/interpolation",
      name: "Interpolation Demo",
    },
    {
      route: "/combinedAnimation",
      name: "Combined Animation",
    },
    {
      route: "/gestureAnimation",
      name: "Gesture Animation",
    },
  ];
  return (
    <View style={styles.container}>
      <View style={{ marginBottom: 20 }}>
        <Text style={{ fontSize: 30, fontWeight: "bold" }}>
          Learn Animation
        </Text>
      </View>
      <View>
        <FlatList
          data={screens}
          renderItem={({ item, index }) => (
            <TouchableOpacity
              style={styles.button}
              onPress={() => router.push(item.route)}
            >
              <Text
                style={{ fontSize: 20, color: "white" }}
                // onPress={() => router.push(item.route)}
              >
                {item.name}
              </Text>
            </TouchableOpacity>
          )}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 100,
  },
  button: {
    backgroundColor: "#007AFF",
    padding: 10,
    borderRadius: 10,
    marginBottom: 10,
  },
});
