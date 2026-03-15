import ScreenWrapper from "@/components/ScreenWrapper";
import { useRouter } from "expo-router";
import React, { useRef } from "react";
import {
    Animated,
    Button,
    Easing,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";

const BasicAnimation = () => {
  const router = useRouter();

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateYAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const rotateAnim = useRef(new Animated.Value(0)).current;
  const springAnim = useRef(new Animated.Value(0)).current;
  const bounceAnim = useRef(new Animated.Value(0)).current;

  const fadeIn = () => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();
  };

  const fadeOut = () => {
    Animated.timing(fadeAnim, {
      toValue: 0,
      duration: 500,
      useNativeDriver: true,
    }).start();
  };

  const translate = () => {
    Animated.timing(translateYAnim, {
      toValue: 100,
      duration: 1000,
      easing: Easing.bezier(0.68, -0.55, 0.27, 1.55), // spring-like easing
      useNativeDriver: true,
    }).start(() => {
      // Reset position after animation
      translateYAnim.setValue(0);
    });
  };

  const scale = () => {
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 2,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const spin = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  const rotate = () => {
    Animated.timing(rotateAnim, {
      toValue: 1,
      duration: 1000,
      easing: Easing.linear,
      useNativeDriver: true,
    }).start(() => {
      // Reset rotation after animation
      rotateAnim.setValue(0);
    });
  };

  const spring = () => {
    Animated.spring(springAnim, {
      toValue: 100,
      friction: 5,
      tension: 40,
      useNativeDriver: true,
    }).start(() => {
      // Reset position after animation
      springAnim.setValue(0);
    });
  };
  const bounce = () => {
    Animated.sequence([
      Animated.spring(bounceAnim, {
        toValue: -100,
        friction: 3,
        tension: 40,
        useNativeDriver: true,
      }),
      Animated.spring(bounceAnim, {
        toValue: 0,
        friction: 3,
        tension: 40,
        useNativeDriver: true,
      }),
    ]).start();
  };
  return (
    <ScreenWrapper>
      <View style={styles.container}>
        <ScrollView
          contentContainerStyle={{ alignItems: "center", padding: 20 }}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.title} onPress={() => router.back()}>
            BasicAnimation
          </Text>

          {/* fade animation */}
          <Text style={{ fontSize: 18, marginBottom: 10 }}>
            Fade In & Out Animation
          </Text>
          <View style={styles.demoContainer}>
            <Animated.View
              style={[styles.box, styles.fadeBox, { opacity: fadeAnim }]}
            ></Animated.View>
            <View style={styles.buttonContainer}>
              <Button title="Fade In" onPress={fadeIn} />
              <Button title="Fade Out" onPress={fadeOut} />
            </View>
          </View>

          {/* translate  animation */}
          <Text style={{ fontSize: 18, marginBottom: 10 }}>
            Translate Animation
          </Text>
          <View style={styles.demoContainer}>
            <Animated.View
              style={[
                styles.box,
                styles.translateBox,
                {
                  transform: [
                    {
                      translateX: translateYAnim,
                    },
                  ],
                },
              ]}
            ></Animated.View>
            <View style={styles.buttonContainer}>
              <Button title="Translate" onPress={translate} />
            </View>
          </View>

          {/* scale  animation */}
          <Text style={{ fontSize: 18, marginBottom: 10 }}>
            Scale Animation
          </Text>
          <View style={styles.demoContainer}>
            <Animated.View
              style={[
                styles.box,
                styles.scaleBox,
                {
                  transform: [
                    {
                      scale: scaleAnim,
                    },
                  ],
                },
              ]}
            ></Animated.View>
            <View style={styles.buttonContainer}>
              <Button title="Scale" onPress={scale} />
            </View>
          </View>

          {/* rotate  animation */}
          <Text style={{ fontSize: 18, marginBottom: 10 }}>
            Rotate Animation
          </Text>
          <View style={styles.demoContainer}>
            <Animated.View
              style={[
                styles.box,
                styles.rotateBox,
                {
                  transform: [
                    {
                      rotate: spin,
                    },
                  ],
                },
              ]}
            ></Animated.View>
            <View style={styles.buttonContainer}>
              <Button title="Rotate" onPress={rotate} />
            </View>
          </View>

          {/* spring  animation */}
          <Text style={{ fontSize: 18, marginBottom: 10 }}>
            Spring Animation
          </Text>
          <View style={styles.demoContainer}>
            <Animated.View
              style={[
                styles.box,
                styles.springBox,
                {
                  transform: [
                    {
                      translateX: springAnim,
                    },
                  ],
                },
              ]}
            ></Animated.View>
            <View style={styles.buttonContainer}>
              <Button title="Spring" onPress={spring} />
            </View>
          </View>

          {/* bounce  animation */}
          <Text style={{ fontSize: 18, marginBottom: 10 }}>
            Bounce Animation
          </Text>
          <View style={styles.demoContainer}>
            <Animated.View
              style={[
                styles.box,
                styles.bounceBox,
                {
                  transform: [
                    {
                      translateY: bounceAnim,
                    },
                  ],
                },
              ]}
            ></Animated.View>
            <View style={styles.buttonContainer}>
              <Button title="Bounce" onPress={bounce} />
            </View>
          </View>
        </ScrollView>
      </View>
    </ScreenWrapper>
  );
};

export default BasicAnimation;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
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
  fadeBox: {
    backgroundColor: "blue",
  },
  translateBox: {
    backgroundColor: "green",
  },
  scaleBox: {
    backgroundColor: "orange",
  },
  rotateBox: {
    backgroundColor: "purple",
  },
  springBox: {
    backgroundColor: "red",
  },
  bounceBox: {
    backgroundColor: "yellow",
  },
});
