import ScreenWrapper from "@/components/ScreenWrapper";
import { useRouter } from "expo-router";
import React, { useRef } from "react";
import {
  Animated,
  Button,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

const Interpolation = () => {
  const router = useRouter();

  const animation = useRef(new Animated.Value(0)).current;

  const backgroundColor = animation.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: ["#FF6347", "#FFD700", "#32CD32"],
  });

  const rotate = animation.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: ["0deg", "180deg", "360deg"],
  });

  const handleStartAnimation = () => {
    Animated.timing(animation, {
      toValue: 1,
      duration: 2500,
      useNativeDriver: true,
    }).start(() => {
      // Reset animation after completion
      animation.setValue(0);
    });
  };
  return (
    <ScreenWrapper>
      <View style={styles.container}>
        <ScrollView contentContainerStyle={{ alignItems: "center", gap: 10 }}>
          <Text style={styles.title} onPress={() => router.back()}>
            Interpolation Demo
          </Text>

          {/*   animation */}
          <Text style={{ fontSize: 18, marginBottom: 10 }}>
            Interpolation Demo
          </Text>
          <View style={styles.demoContainer}>
            <Animated.View
              style={[styles.box, { backgroundColor, transform: [{ rotate }] }]}
            ></Animated.View>
            <View style={styles.buttonContainer}>
              <Button title="Start Animation" onPress={handleStartAnimation} />
            </View>
          </View>
        </ScrollView>
      </View>
    </ScreenWrapper>
  );
};

export default Interpolation;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  demoContainer: {
    alignItems: "center",
    marginBottom: 20,
    width: "100%",
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-around",

    width: "100%",
  },
  box: {
    width: 100,
    height: 100,

    marginVertical: 10,
    borderRadius: 10,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  bounceBox: {
    backgroundColor: "#FF6347",
  },
});
