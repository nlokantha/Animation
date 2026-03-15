import ScreenWrapper from "@/components/ScreenWrapper";
import { useRouter } from "expo-router";
import React, { useRef } from "react";
import { Animated, Button, StyleSheet, Text, View } from "react-native";

const CombinedAnimation = () => {
  const router = useRouter();

  const moveAndRotateAnim = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  const combinedAnimation = () => {
    moveAndRotateAnim.setValue(0);

    Animated.timing(moveAndRotateAnim, {
      toValue: 1,
      duration: 2000,
      useNativeDriver: true,
    }).start();
  };

  const pulseAnimation = () => {
    pulseAnim.setValue(1);
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.5,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
      ]),
    ).start();
  };

  const moveX = moveAndRotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 100],
  });

  const moveY = moveAndRotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 100],
  });

  const rotate = moveAndRotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  const backgroundColor = moveAndRotateAnim.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: ["lightblue", "yellow", "lightcoral"],
  });

  return (
    <ScreenWrapper>
      <View style={styles.container}>
        <Text style={styles.title} onPress={() => router.back()}>
          CombinedAnimation
        </Text>

        {/*   animation */}
        <Text style={{ fontSize: 18, marginBottom: 10 }}>
          Combined Move, Rotate & Pulse Animation
        </Text>
        <View style={styles.demoContainer}>
          <Animated.View
            style={[
              styles.box,
              styles.comboBox,
              {
                backgroundColor: backgroundColor,
                transform: [
                  {
                    translateX: moveX,
                  },
                  {
                    translateY: moveY,
                  },
                  {
                    rotate: rotate,
                  },
                  {
                    scale: pulseAnim,
                  },
                ],
              },
            ]}
          ></Animated.View>
          <View style={styles.buttonContainer}>
            <Button title="Move & Rotate" onPress={combinedAnimation} />
            <Button title="Pulse" onPress={pulseAnimation} />
          </View>
        </View>
      </View>
    </ScreenWrapper>
  );
};

export default CombinedAnimation;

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
  comboBox: {
    backgroundColor: "lightblue",
  },
});
