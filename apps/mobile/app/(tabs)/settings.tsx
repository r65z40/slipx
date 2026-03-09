import { useState } from "react";
import { View, Text, StyleSheet, ScrollView, Pressable, Switch } from "react-native";
import { colors, spacing, fontSize } from "@/styles/theme";

export default function SettingsScreen() {
  const [rewind, setRewind] = useState(30);
  const [morningNotif, setMorningNotif] = useState(true);
  const [pushNotif, setPushNotif] = useState(true);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Paramètres</Text>

      {/* Rewind */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Retour automatique</Text>
        <Text style={styles.sectionDesc}>
          Temps de recul lors d&apos;une reprise.
        </Text>
        <View style={styles.optionsRow}>
          {[15, 30, 60, 120].map((val) => (
            <Pressable
              key={val}
              style={[styles.option, rewind === val && styles.optionActive]}
              onPress={() => setRewind(val)}
            >
              <Text
                style={[styles.optionText, rewind === val && styles.optionTextActive]}
              >
                {val < 60 ? `${val}s` : `${val / 60}min`}
              </Text>
            </Pressable>
          ))}
        </View>
      </View>

      {/* Notifications */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Notifications</Text>
        <View style={styles.toggleRow}>
          <View>
            <Text style={styles.toggleLabel}>Rappel matinal</Text>
            <Text style={styles.toggleDesc}>Rappel avec votre dernière session</Text>
          </View>
          <Switch
            value={morningNotif}
            onValueChange={setMorningNotif}
            trackColor={{ false: colors.border, true: colors.red }}
          />
        </View>
        <View style={styles.toggleRow}>
          <View>
            <Text style={styles.toggleLabel}>Push notifications</Text>
            <Text style={styles.toggleDesc}>Alertes sur votre mobile</Text>
          </View>
          <Switch
            value={pushNotif}
            onValueChange={setPushNotif}
            trackColor={{ false: colors.border, true: colors.red }}
          />
        </View>
      </View>

      {/* Privacy */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Confidentialité</Text>
        <Text style={styles.privacyText}>
          Slipx collecte uniquement les données nécessaires au fonctionnement.
          Aucune donnée médicale. Aucun tracking tiers. Suppression possible à tout moment.
        </Text>
      </View>

      {/* Danger */}
      <View style={[styles.section, styles.dangerSection]}>
        <Text style={styles.dangerTitle}>Zone de danger</Text>
        <Pressable style={styles.dangerBtn}>
          <Text style={styles.dangerBtnText}>Supprimer mon compte</Text>
        </Pressable>
      </View>

      <Text style={styles.version}>Slipx v0.1.0</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  content: { padding: spacing.lg, paddingBottom: 100 },
  title: { fontSize: fontSize.xxl, fontWeight: "bold", color: colors.textPrimary, marginBottom: spacing.lg },
  section: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: spacing.lg,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  sectionTitle: { fontSize: fontSize.lg, fontWeight: "600", color: colors.textPrimary, marginBottom: 4 },
  sectionDesc: { fontSize: fontSize.sm, color: colors.textMuted, marginBottom: spacing.md },
  optionsRow: { flexDirection: "row", gap: spacing.sm },
  option: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    backgroundColor: colors.card,
    alignItems: "center",
    borderWidth: 1,
    borderColor: colors.border,
  },
  optionActive: { backgroundColor: colors.red, borderColor: colors.red },
  optionText: { color: colors.textMuted, fontSize: fontSize.sm, fontWeight: "500" },
  optionTextActive: { color: "white" },
  toggleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: spacing.sm,
  },
  toggleLabel: { fontSize: fontSize.md, color: colors.textPrimary, fontWeight: "500" },
  toggleDesc: { fontSize: fontSize.xs, color: colors.textMuted, marginTop: 2 },
  privacyText: { fontSize: fontSize.sm, color: colors.textMuted, lineHeight: 20 },
  dangerSection: { borderColor: "rgba(220,38,38,0.3)" },
  dangerTitle: { fontSize: fontSize.lg, fontWeight: "600", color: colors.red, marginBottom: spacing.md },
  dangerBtn: {
    backgroundColor: "rgba(220,38,38,0.1)",
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(220,38,38,0.3)",
  },
  dangerBtnText: { color: "#f87171", fontSize: fontSize.sm, fontWeight: "500" },
  version: { textAlign: "center", color: colors.textMuted, fontSize: fontSize.xs, marginTop: spacing.lg },
});
