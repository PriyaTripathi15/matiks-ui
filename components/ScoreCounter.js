import React, { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedReaction,
  runOnJS,
  withTiming,
  Easing,
} from "react-native-reanimated";

export default function ScoreCounter({ score, onFinish, theme }) {
  const progress = useSharedValue(0);
  const [displayScore, setDisplayScore] = useState(0);

  useEffect(() => {
    progress.value = withTiming(
      1.1,
      { duration: 1500, easing: Easing.out(Easing.cubic) },
      () => {
        progress.value = withTiming(1, { duration: 300 }, () => {
          onFinish && onFinish();
        });
      }
    );
  }, []);

  useAnimatedReaction(
    () => Math.max(0, Math.floor(progress.value * score)),
    (nextValue, prevValue) => {
      if (nextValue !== prevValue) {
        runOnJS(setDisplayScore)(nextValue);
      }
    }
  );

  return (
    <View style={styles.wrap}>
      <Text style={[styles.score, { color: theme.text }]}>{displayScore}</Text>
      <Text style={[styles.caption, { color: theme.mutedText }]}>points earned in this round</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: 4,
  },
  score: {
    fontSize: 54,
    fontWeight: "900",
    letterSpacing: -1.2,
  },
  caption: {
    fontSize: 14,
    fontWeight: "600",
  },
});
