import ScreenWrapper from "@/components/ScreenWrapper";
import { useRouter } from "expo-router";
import React, { useRef } from "react";
import { Animated, PanResponder, StyleSheet, Text, View } from "react-native";

const GestureAnimation = () => {
  const router = useRouter();
  const pan = useRef(new Animated.ValueXY()).current;

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderMove: Animated.event([null, { dx: pan.x, dy: pan.y }], {
        useNativeDriver: false,
      }),
      onPanResponderRelease: () => {
        Animated.spring(pan, {
          toValue: { x: 0, y: 0 },
          useNativeDriver: false,
        }).start();
      },
    }),
  ).current;

  return (
    <ScreenWrapper>
      <View style={styles.container}>
        <Text style={styles.title} onPress={() => router.back()}>
          GestureAnimation
        </Text>

        {/*   animation */}
        <Text style={{ fontSize: 18, marginBottom: 10 }}>
          Gesture Animation
        </Text>
        <Text>Drag Me</Text>
        <View style={styles.demoContainer}>
          <Animated.View
            style={[styles.box, styles.dragBox, pan.getLayout()]}
            {...panResponder.panHandlers}
          ></Animated.View>
          {/* <View style={styles.buttonContainer}>
            <Button title="Start Animation" />
          </View> */}
        </View>
      </View>
    </ScreenWrapper>
  );
};

export default GestureAnimation;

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
  dragBox: {
    backgroundColor: "lightblue",
  },
});
