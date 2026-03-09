import { View, Text, StyleSheet, ScrollView, Pressable } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { colors, spacing, fontSize } from "@/styles/theme";

function formatTime(s: number): string {
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = Math.floor(s % 60);
  if (h > 0) return `${h}:${m.toString().padStart(2, "0")}:${sec.toString().padStart(2, "0")}`;
  return `${m}:${sec.toString().padStart(2, "0")}`;
}

export default function SessionDetailScreen() {
  const { id } = useLocalSearchParams();

  // Mock data
  const session = {
    id,
    platform: "netflix",
    contentTitle: "Stranger Things",
    contentSubtitle: "Le monde à l'envers",
    season: 4,
    episode: 7,
    currentTimestamp: 4354,
    safeResumeTimestamp: 4324,
    rewindApplied: 30,
    status: "simulated_sleep",
    sleepSimulatedAt: "8 mars à 23:42",
    sourceType: "extension",
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Title card */}
      <View style={styles.titleCard}>
        <Text style={styles.title}>{session.contentTitle}</Text>
        <Text style={styles.subtitle}>{session.contentSubtitle}</Text>
        <Text style={styles.meta}>
          Netflix · S{session.season}E{session.episode}
        </Text>

        <View style={styles.statsGrid}>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Position</Text>
            <Text style={styles.statValue}>{formatTime(session.currentTimestamp)}</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Reprise</Text>
            <Text style={[styles.statValue, { color: colors.red }]}>
              {formatTime(session.safeResumeTimestamp)}
            </Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Rewind</Text>
            <Text style={styles.statValue}>-{session.rewindApplied}s</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Source</Text>
            <Text style={styles.statValue}>{session.sourceType}</Text>
          </View>
        </View>
      </View>

      {/* Resume actions */}
      <View style={styles.resumeCard}>
        <Text style={styles.resumeLabel}>Point de reprise prêt</Text>
        <Text style={styles.resumeTime}>
          {formatTime(session.safeResumeTimestamp)}
        </Text>
        <Text style={styles.resumeMeta}>
          Dernier arrêt simulé le {session.sleepSimulatedAt}
        </Text>

        <Pressable style={styles.resumeBtn}>
          <Text style={styles.resumeBtnText}>Reprendre ici</Text>
        </Pressable>
        <Pressable style={styles.secondaryBtn}>
          <Text style={styles.secondaryBtnText}>Revenir 30s avant</Text>
        </Pressable>
        <Pressable style={styles.secondaryBtn}>
          <Text style={styles.secondaryBtnText}>Revoir 2 dernières min</Text>
        </Pressable>
      </View>

      {/* Actions */}
      <Pressable style={styles.secondaryBtn}>
        <Text style={styles.secondaryBtnText}>Marquer comme terminé</Text>
      </Pressable>
      <Pressable style={styles.dangerBtn}>
        <Text style={styles.dangerBtnText}>Supprimer la session</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  content: { padding: spacing.lg, paddingBottom: 100 },
  titleCard: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: spacing.lg,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  title: { fontSize: fontSize.xl, fontWeight: "bold", color: colors.textPrimary },
  subtitle: { fontSize: fontSize.sm, color: colors.textMuted, marginTop: 2 },
  meta: { fontSize: fontSize.sm, color: colors.textMuted, marginTop: spacing.sm },
  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.md,
    marginTop: spacing.lg,
    paddingTop: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  statItem: { width: "45%" },
  statLabel: { fontSize: fontSize.xs, color: colors.textMuted },
  statValue: { fontSize: fontSize.md, color: colors.textPrimary, fontWeight: "500", marginTop: 2 },
  resumeCard: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: spacing.lg,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  resumeLabel: { fontSize: fontSize.sm, color: colors.textMuted },
  resumeTime: {
    fontSize: 36,
    fontWeight: "bold",
    color: colors.red,
    marginTop: spacing.sm,
    fontFamily: "monospace",
  },
  resumeMeta: { fontSize: fontSize.xs, color: colors.textMuted, marginTop: 4, marginBottom: spacing.lg },
  resumeBtn: {
    backgroundColor: colors.red,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: spacing.sm,
  },
  resumeBtnText: { color: "white", fontWeight: "600", fontSize: fontSize.md },
  secondaryBtn: {
    backgroundColor: colors.surface,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  secondaryBtnText: { color: colors.textSecondary, fontSize: fontSize.md },
  dangerBtn: {
    backgroundColor: "rgba(220,38,38,0.1)",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(220,38,38,0.3)",
  },
  dangerBtnText: { color: "#f87171", fontSize: fontSize.md },
});
