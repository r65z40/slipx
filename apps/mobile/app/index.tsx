import { useEffect } from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { useRouter } from "expo-router";
import { colors, spacing, fontSize } from "@/styles/theme";

export default function SplashScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.logoContainer}>
        <Text style={styles.logo}>
          Slip<Text style={styles.logoAccent}>x</Text>
        </Text>
        <Text style={styles.tagline}>Never lose your place at night.</Text>
      </View>

      <View style={styles.actions}>
        <Pressable
          style={styles.primaryButton}
          onPress={() => router.push("/auth")}
        >
          <Text style={styles.primaryButtonText}>Commencer</Text>
        </Pressable>
        <Pressable
          style={styles.secondaryButton}
          onPress={() => router.push("/(tabs)/home")}
        >
          <Text style={styles.secondaryButtonText}>Mode démo</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
    justifyContent: "center",
    alignItems: "center",
    padding: spacing.xl,
  },
  logoContainer: {
    alignItems: "center",
    flex: 1,
    justifyContent: "center",
  },
  logo: {
    fontSize: 48,
    fontWeight: "bold",
    color: colors.textPrimary,
  },
  logoAccent: {
    color: colors.red,
  },
  tagline: {
    fontSize: fontSize.md,
    color: colors.textMuted,
    marginTop: spacing.sm,
  },
  actions: {
    width: "100%",
    gap: spacing.md,
    paddingBottom: spacing.xxl,
  },
  primaryButton: {
    backgroundColor: colors.red,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  primaryButtonText: {
    color: "white",
    fontSize: fontSize.md,
    fontWeight: "600",
  },
  secondaryButton: {
    backgroundColor: colors.surface,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    borderWidth: 1,
    borderColor: colors.border,
  },
  secondaryButtonText: {
    color: colors.textSecondary,
    fontSize: fontSize.md,
    fontWeight: "500",
  },
});
