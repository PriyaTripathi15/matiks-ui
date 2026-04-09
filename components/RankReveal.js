import React, { useEffect } from "react";
import { StyleSheet, Text } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
} from "react-native-reanimated";

export default function RankReveal({ visible, rank, theme }) {
  const translateY = useSharedValue(100);
  const opacity = useSharedValue(0);

  useEffect(() => {
    let timeoutId;
    if (visible) {
      timeoutId = setTimeout(() => {
        translateY.value = withTiming(0, { duration: 600 });
        opacity.value = withTiming(1, { duration: 600 });
      }, 200);
    }

    return () => {
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
    };
  }, [visible]);

  const style = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
    opacity: opacity.value,
  }));

  return (
    <Animated.View
      style={[
        styles.card,
        { backgroundColor: theme.rankBackground, borderColor: theme.border },
        style,
      ]}
    >
      <Text style={[styles.label, { color: theme.mutedText }]}>Final rank</Text>
      <Text style={[styles.rank, { color: theme.text }]}>#{rank}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 24,
    borderWidth: 1,
    padding: 18,
    gap: 4,
  },
  label: {
    fontSize: 13,
    fontWeight: "700",
    letterSpacing: 0.6,
    textTransform: "uppercase",
  },
  rank: {
    fontSize: 24,
    fontWeight: "900",
  },
});
