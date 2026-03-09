import { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Alert,
} from "react-native";
import { useRouter } from "expo-router";
import { colors, spacing, fontSize } from "@/styles/theme";

const platformLabels: Record<string, string> = {
  youtube: "YouTube",
  netflix: "Netflix",
  prime: "Prime Video",
  disney: "Disney+",
};

const platformColors: Record<string, string> = {
  youtube: "#ef4444",
  netflix: "#dc2626",
  prime: "#22d3ee",
  disney: "#3b82f6",
};

function formatTime(s: number): string {
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = Math.floor(s % 60);
  if (h > 0) return `${h}:${m.toString().padStart(2, "0")}:${sec.toString().padStart(2, "0")}`;
  return `${m}:${sec.toString().padStart(2, "0")}`;
}

const mockSessions = [
  {
    id: "1",
    platform: "netflix",
    contentTitle: "Stranger Things",
    season: 4,
    episode: 7,
    currentTimestamp: 4354,
    safeResumeTimestamp: 4324,
    rewindApplied: 30,
    status: "simulated_sleep",
    sleepSimulatedAt: "Hier à 23:42",
  },
  {
    id: "2",
    platform: "youtube",
    contentTitle: "The Art of Programming",
    season: null,
    episode: null,
    currentTimestamp: 7821,
    safeResumeTimestamp: 7791,
    rewindApplied: 30,
    status: "simulated_sleep",
    sleepSimulatedAt: "7 mars à 22:15",
  },
];

export default function HomeScreen() {
  const router = useRouter();
  const [sessions] = useState(mockSessions);
  const lastSession = sessions[0];

  function handleSimulateSleep() {
    Alert.alert(
      "Session enregistrée",
      "Endormissement simulé. Votre point de reprise est prêt.",
      [{ text: "OK" }]
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Resume banner */}
      {lastSession && lastSession.status === "simulated_sleep" && (
        <View style={styles.resumeBanner}>
          <Text style={styles.resumeLabel}>
            Reprenez là où votre nuit s&apos;est arrêtée
          </Text>
          <Text style={styles.resumeTitle}>{lastSession.contentTitle}</Text>
          <Text style={styles.resumePlatform}>
            {platformLabels[lastSession.platform]}
            {lastSession.season && ` · S${lastSession.season}E${lastSession.episode}`}
          </Text>
          <Text style={styles.resumeTimestamp}>
            Retour recommandé : {formatTime(lastSession.safeResumeTimestamp)}
          </Text>
          <View style={styles.resumeActions}>
            <Pressable style={styles.resumeBtn}>
              <Text style={styles.resumeBtnText}>Reprendre</Text>
            </Pressable>
            <Pressable style={styles.rewindBtn}>
              <Text style={styles.rewindBtnText}>-30s</Text>
            </Pressable>
            <Pressable style={styles.rewindBtn}>
              <Text style={styles.rewindBtnText}>-2min</Text>
            </Pressable>
          </View>
        </View>
      )}

      {/* Stats */}
      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>3</Text>
          <Text style={styles.statLabel}>Sessions</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>1h 30m</Text>
          <Text style={styles.statLabel}>Sauvegardé</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>2</Text>
          <Text style={styles.statLabel}>En attente</Text>
        </View>
      </View>

      {/* Simulate button */}
      <View style={styles.simulateSection}>
        <Text style={styles.sectionTitle}>Mode Démo</Text>
        <Pressable style={styles.simulateBtn} onPress={handleSimulateSleep}>
          <Text style={styles.simulateIcon}>🌙</Text>
          <Text style={styles.simulateLabel}>SIMULER</Text>
          <Text style={styles.simulateSub}>endormissement</Text>
        </Pressable>
      </View>

      {/* Recent sessions */}
      <Text style={styles.sectionTitle}>Dernières sessions</Text>
      {sessions.map((session) => (
        <Pressable
          key={session.id}
          style={styles.sessionCard}
          onPress={() => router.push(`/session/${session.id}`)}
        >
          <View style={styles.sessionHeader}>
            <View
              style={[
                styles.platformDot,
                { backgroundColor: platformColors[session.platform] || colors.textMuted },
              ]}
            />
            <View style={styles.sessionInfo}>
              <Text style={styles.sessionTitle} numberOfLines={1}>
                {session.contentTitle}
              </Text>
              <Text style={styles.sessionMeta}>
                {platformLabels[session.platform]}
                {session.season && ` · S${session.season}E${session.episode}`}
                {" · "}
                {formatTime(session.currentTimestamp)}
              </Text>
            </View>
            <View
              style={[
                styles.statusBadge,
                session.status === "simulated_sleep" && styles.statusSleep,
              ]}
            >
              <Text style={styles.statusText}>
                {session.status === "simulated_sleep" ? "Endormi" : "Terminé"}
              </Text>
            </View>
          </View>
          {session.status === "simulated_sleep" && (
            <Text style={styles.sessionResume}>
              Point de reprise : {formatTime(session.safeResumeTimestamp)}
            </Text>
          )}
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  content: { padding: spacing.lg, paddingBottom: 100 },
  resumeBanner: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  resumeLabel: { fontSize: fontSize.sm, color: colors.textMuted, marginBottom: 4 },
  resumeTitle: { fontSize: fontSize.lg, fontWeight: "bold", color: colors.textPrimary },
  resumePlatform: { fontSize: fontSize.sm, color: colors.textMuted, marginTop: 2 },
  resumeTimestamp: { fontSize: fontSize.sm, color: colors.red, marginTop: spacing.sm, fontFamily: Platform.OS === "ios" ? "Menlo" : "monospace" },
  resumeActions: { flexDirection: "row", gap: spacing.sm, marginTop: spacing.md },
  resumeBtn: { backgroundColor: colors.red, paddingHorizontal: 20, paddingVertical: 10, borderRadius: 8 },
  resumeBtnText: { color: "white", fontWeight: "600", fontSize: fontSize.sm },
  rewindBtn: { backgroundColor: colors.surface, paddingHorizontal: 16, paddingVertical: 10, borderRadius: 8, borderWidth: 1, borderColor: colors.border },
  rewindBtnText: { color: colors.textSecondary, fontSize: fontSize.sm },
  statsRow: { flexDirection: "row", gap: spacing.sm, marginBottom: spacing.lg },
  statCard: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
  },
  statValue: { fontSize: fontSize.xl, fontWeight: "bold", color: colors.textPrimary },
  statLabel: { fontSize: fontSize.xs, color: colors.textMuted, marginTop: 2 },
  simulateSection: { alignItems: "center", marginBottom: spacing.xl },
  sectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: "600",
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  simulateBtn: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: colors.red,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: colors.red,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 10,
  },
  simulateIcon: { fontSize: 32, marginBottom: 4 },
  simulateLabel: { color: "white", fontSize: 10, fontWeight: "bold", letterSpacing: 2 },
  simulateSub: { color: "rgba(255,255,255,0.6)", fontSize: 9 },
  sessionCard: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: spacing.md,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  sessionHeader: { flexDirection: "row", alignItems: "center", gap: spacing.sm },
  platformDot: { width: 8, height: 8, borderRadius: 4 },
  sessionInfo: { flex: 1 },
  sessionTitle: { fontSize: fontSize.md, fontWeight: "500", color: colors.textPrimary },
  sessionMeta: { fontSize: fontSize.xs, color: colors.textMuted, marginTop: 2 },
  statusBadge: {
    backgroundColor: colors.card,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
  },
  statusSleep: { backgroundColor: "rgba(220,38,38,0.15)" },
  statusText: { fontSize: fontSize.xs, color: colors.textSecondary },
  sessionResume: {
    fontSize: fontSize.sm,
    color: colors.red,
    marginTop: spacing.sm,
    fontFamily: "monospace",
  },
});

import { Platform } from "react-native";
