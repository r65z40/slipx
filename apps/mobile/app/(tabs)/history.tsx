import { useState } from "react";
import { View, Text, StyleSheet, ScrollView, Pressable } from "react-native";
import { useRouter } from "expo-router";
import { colors, spacing, fontSize } from "@/styles/theme";

const platformLabels: Record<string, string> = {
  youtube: "YouTube", netflix: "Netflix", prime: "Prime Video", disney: "Disney+",
};

const platformColors: Record<string, string> = {
  youtube: "#ef4444", netflix: "#dc2626", prime: "#22d3ee", disney: "#3b82f6",
};

function formatTime(s: number): string {
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = Math.floor(s % 60);
  if (h > 0) return `${h}:${m.toString().padStart(2, "0")}:${sec.toString().padStart(2, "0")}`;
  return `${m}:${sec.toString().padStart(2, "0")}`;
}

const allSessions = [
  { id: "1", platform: "netflix", contentTitle: "Stranger Things", season: 4, episode: 7, currentTimestamp: 4354, safeResumeTimestamp: 4324, status: "simulated_sleep", date: "8 mars" },
  { id: "2", platform: "youtube", contentTitle: "The Art of Programming", season: null, episode: null, currentTimestamp: 7821, safeResumeTimestamp: 7791, status: "simulated_sleep", date: "7 mars" },
  { id: "3", platform: "disney", contentTitle: "The Mandalorian", season: 3, episode: 5, currentTimestamp: 2134, safeResumeTimestamp: 2104, status: "completed", date: "6 mars" },
  { id: "4", platform: "prime", contentTitle: "The Boys", season: 4, episode: 2, currentTimestamp: 3200, safeResumeTimestamp: 3170, status: "resumed", date: "5 mars" },
];

export default function HistoryScreen() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Historique</Text>
      <Text style={styles.subtitle}>Toutes vos sessions de visionnage.</Text>

      {allSessions.map((session) => (
        <Pressable
          key={session.id}
          style={styles.card}
          onPress={() => router.push(`/session/${session.id}`)}
        >
          <View style={styles.row}>
            <View
              style={[
                styles.dot,
                { backgroundColor: platformColors[session.platform] || colors.textMuted },
              ]}
            />
            <View style={styles.info}>
              <Text style={styles.sessionTitle} numberOfLines={1}>
                {session.contentTitle}
              </Text>
              <Text style={styles.meta}>
                {platformLabels[session.platform]}
                {session.season && ` · S${session.season}E${session.episode}`}
                {" · "}
                {formatTime(session.currentTimestamp)}
                {" · "}
                {session.date}
              </Text>
            </View>
          </View>
          {session.status === "simulated_sleep" && (
            <Text style={styles.resume}>
              Reprise : {formatTime(session.safeResumeTimestamp)}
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
  title: { fontSize: fontSize.xxl, fontWeight: "bold", color: colors.textPrimary },
  subtitle: { fontSize: fontSize.sm, color: colors.textMuted, marginBottom: spacing.lg },
  card: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: spacing.md,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  row: { flexDirection: "row", alignItems: "center", gap: spacing.sm },
  dot: { width: 8, height: 8, borderRadius: 4 },
  info: { flex: 1 },
  sessionTitle: { fontSize: fontSize.md, fontWeight: "500", color: colors.textPrimary },
  meta: { fontSize: fontSize.xs, color: colors.textMuted, marginTop: 2 },
  resume: { fontSize: fontSize.sm, color: colors.red, marginTop: spacing.sm },
});
