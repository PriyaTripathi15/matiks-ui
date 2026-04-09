import React, { useMemo, useState } from "react";
import {
  Pressable,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import ScoreCounter from "./components/ScoreCounter";
import ComboBadge from "./components/ComboBadge";
import RankReveal from "./components/RankReveal";
import ShareButton from "./components/ShareButton";

const themePresets = {
  dark: {
    background: "#0B1020",
    surface: "#121A33",
    surfaceElevated: "#182243",
    text: "#F6F7FB",
    mutedText: "#A9B2D0",
    accent: "#F6C453",
    accentDeep: "#C47F2A",
    accentSoft: "rgba(246, 196, 83, 0.14)",
    border: "rgba(255, 255, 255, 0.08)",
    toggleBg: "rgba(255, 255, 255, 0.06)",
    toggleText: "#F6F7FB",
    shareBackground: "#2563EB",
    shareHighlight: "#60A5FA",
    badgeBackground: "rgba(246, 196, 83, 0.14)",
    rankBackground: "rgba(255, 255, 255, 0.05)",
  },
  light: {
    background: "#F6F1E8",
    surface: "#FFF9F1",
    surfaceElevated: "#FFF2DD",
    text: "#1F1A17",
    mutedText: "#6C5F56",
    accent: "#A85A18",
    accentDeep: "#6F3A12",
    accentSoft: "rgba(168, 90, 24, 0.12)",
    border: "rgba(85, 58, 27, 0.10)",
    toggleBg: "rgba(168, 90, 24, 0.10)",
    toggleText: "#6F3A12",
    shareBackground: "#1D4ED8",
    shareHighlight: "#93C5FD",
    badgeBackground: "rgba(168, 90, 24, 0.10)",
    rankBackground: "rgba(255, 255, 255, 0.65)",
  },
};

export default function App() {
  const [showRank, setShowRank] = useState(false);
  const [themeName, setThemeName] = useState("dark");
  const rotation = useSharedValue(0);

  const theme = useMemo(() => themePresets[themeName], [themeName]);
  const isDark = themeName === "dark";

  const iconStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }],
  }));

  const toggleTheme = () => {
    setThemeName((currentTheme) => {
      const nextTheme = currentTheme === "dark" ? "light" : "dark";
      rotation.value = withTiming(rotation.value + 180, { duration: 280 });
      return nextTheme;
    });
  };

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: theme.background }]}>
      <StatusBar
        barStyle={isDark ? "light-content" : "dark-content"}
        backgroundColor={theme.background}
      />
      <View style={[styles.backgroundGlow, { backgroundColor: theme.accentSoft }]} />
      <View style={styles.container}>
        <View style={[styles.headerCard, { backgroundColor: theme.surface, borderColor: theme.border }]}>
          <View>
            <Text style={[styles.title, { color: theme.text }]}>Matiks Scoreboard</Text>
          </View>
          <Pressable
            onPress={toggleTheme}
            style={({ pressed }) => [
              styles.toggle,
              {
                backgroundColor: theme.toggleBg,
                borderColor: theme.border,
                opacity: pressed ? 0.8 : 1,
              },
            ]}
          >
            <Animated.View style={iconStyle}>
              <Ionicons
                name={isDark ? "moon" : "sunny"}
                size={20}
                color={theme.toggleText}
              />
            </Animated.View>
            <Text style={[styles.toggleLabel, { color: theme.toggleText }]}></Text>
          </Pressable>
        </View>

        <View style={[styles.heroCard, { backgroundColor: theme.surfaceElevated, borderColor: theme.border }]}>
          <Text style={[styles.sectionLabel, { color: theme.mutedText }]}>Current score</Text>
          <ScoreCounter score={2840} onFinish={() => setShowRank(true)} theme={theme} />
          <ComboBadge combo={7} theme={theme} />
          <RankReveal visible={showRank} rank="3 of 1200" theme={theme} />
        </View>

        <ShareButton theme={theme} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  backgroundGlow: {
    position: "absolute",
    width: 260,
    height: 260,
    borderRadius: 260,
    top: -80,
    right: -60,
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 28,
    gap: 16,
  },
  headerCard: {
    borderWidth: 1,
    borderRadius: 24,
    padding: 18,
    gap: 14,
  },
  eyebrow: {
    fontSize: 12,
    letterSpacing: 1.4,
    textTransform: "uppercase",
    marginBottom: 6,
  },
  title: {
    fontSize: 26,
    fontWeight: "800",
    lineHeight: 32,
  },
  toggle: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    borderRadius: 999,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  toggleLabel: {
    fontSize: 13,
    fontWeight: "700",
  },
  heroCard: {
    flex: 1,
    borderRadius: 28,
    borderWidth: 1,
    padding: 22,
    justifyContent: "center",
    gap: 18,
  },
  sectionLabel: {
    fontSize: 13,
    fontWeight: "700",
    letterSpacing: 0.6,
    textTransform: "uppercase",
  },
});
