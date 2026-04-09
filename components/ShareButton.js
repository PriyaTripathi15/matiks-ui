import React, { useEffect } from "react";
import { Pressable, StyleSheet, Text } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withSequence,
} from "react-native-reanimated";

export default function ShareButton({ theme }) {
  const scale = useSharedValue(1);
  const shimmer = useSharedValue(0);

  useEffect(() => {
    shimmer.value = withRepeat(withTiming(1, { duration: 1500 }), -1, true);
  }, []);

  const style = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: 0.8 + shimmer.value * 0.2,
  }));

  const onPress = () => {
    scale.value = withSequence(
      withTiming(0.9, { duration: 100 }),
      withTiming(1, { duration: 150 })
    );
  };

  return (
    <Pressable onPress={onPress}>
      <Animated.View
        style={[
          styles.button,
          {
            backgroundColor: theme.shareBackground,
            borderColor: theme.border,
          },
          style,
        ]}
      >
        <Text style={[styles.label, { color: "#EFF6FF" }]}> 
          Share Result
        </Text>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignSelf: "stretch",
    paddingVertical: 16,
    borderRadius: 18,
    borderWidth: 1,
    alignItems: "center",
  },
  label: {
    fontSize: 16,
    fontWeight: "800",
    letterSpacing: 0.3,
  },
});
