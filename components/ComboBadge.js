import React, { useEffect } from "react";
import { StyleSheet } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSequence,
  withSpring,
  withRepeat,
  withTiming,
} from "react-native-reanimated";

export default function ComboBadge({ combo, theme }) {
  const scale = useSharedValue(0);
  const flameScale = useSharedValue(1);
  const opacity = useSharedValue(1);

  useEffect(() => {
    scale.value = withSequence(withSpring(1.15), withSpring(1));

    flameScale.value = withRepeat(
      withSequence(
        withTiming(1.2, { duration: 500 }),
        withTiming(1, { duration: 500 })
      ),
      -1,
      true
    );

    opacity.value = withRepeat(
      withSequence(
        withTiming(0.6, { duration: 500 }),
        withTiming(1, { duration: 500 })
      ),
      -1,
      true
    );
  }, []);

  const badgeStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const flameStyle = useAnimatedStyle(() => ({
    transform: [{ scale: flameScale.value }],
    opacity: opacity.value,
  }));

  return (
    <Animated.View
      style={[
        styles.badge,
        { backgroundColor: theme.badgeBackground, borderColor: theme.border },
        badgeStyle,
      ]}
    >
      <Animated.Text style={[styles.text, { color: theme.accent }, flameStyle]}>
        🔥 {combo} Combo Streak!
      </Animated.Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: "flex-start",
    borderRadius: 999,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  text: {
    fontSize: 18,
    fontWeight: "800",
  },
});
