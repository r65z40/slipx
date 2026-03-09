import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Pressable,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useRouter } from "expo-router";
import { colors, spacing, fontSize } from "@/styles/theme";

export default function AuthScreen() {
  const router = useRouter();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit() {
    setError("");
    // Demo mode — just navigate
    router.replace("/(tabs)/home");
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <View style={styles.inner}>
        <Text style={styles.logo}>
          Slip<Text style={styles.logoAccent}>x</Text>
        </Text>

        <View style={styles.card}>
          <Text style={styles.title}>
            {isLogin ? "Connexion" : "Créer un compte"}
          </Text>
          <Text style={styles.subtitle}>
            {isLogin
              ? "Retrouvez vos sessions de visionnage."
              : "Commencez à sauvegarder vos sessions."}
          </Text>

          {error ? <Text style={styles.error}>{error}</Text> : null}

          {!isLogin && (
            <TextInput
              style={styles.input}
              placeholder="Nom"
              placeholderTextColor={colors.textMuted}
              value={name}
              onChangeText={setName}
            />
          )}

          <TextInput
            style={styles.input}
            placeholder="Email"
            placeholderTextColor={colors.textMuted}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <TextInput
            style={styles.input}
            placeholder="Mot de passe"
            placeholderTextColor={colors.textMuted}
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />

          <Pressable style={styles.submitBtn} onPress={handleSubmit}>
            <Text style={styles.submitText}>
              {isLogin ? "Se connecter" : "Créer mon compte"}
            </Text>
          </Pressable>

          <Pressable onPress={() => setIsLogin(!isLogin)}>
            <Text style={styles.switchText}>
              {isLogin ? "Pas de compte ? Créer un compte" : "Déjà un compte ? Se connecter"}
            </Text>
          </Pressable>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  inner: {
    flex: 1,
    justifyContent: "center",
    padding: spacing.lg,
  },
  logo: {
    fontSize: 32,
    fontWeight: "bold",
    color: colors.textPrimary,
    textAlign: "center",
    marginBottom: spacing.xl,
  },
  logoAccent: { color: colors.red },
  card: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  title: {
    fontSize: fontSize.xl,
    fontWeight: "600",
    color: colors.textPrimary,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: fontSize.sm,
    color: colors.textMuted,
    marginBottom: spacing.lg,
  },
  error: {
    backgroundColor: "rgba(220,38,38,0.1)",
    color: "#f87171",
    fontSize: fontSize.sm,
    padding: spacing.md,
    borderRadius: 8,
    marginBottom: spacing.md,
    overflow: "hidden",
  },
  input: {
    backgroundColor: colors.bg,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    padding: 14,
    color: colors.textPrimary,
    fontSize: fontSize.md,
    marginBottom: spacing.md,
  },
  submitBtn: {
    backgroundColor: colors.red,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: spacing.md,
  },
  submitText: {
    color: "white",
    fontWeight: "600",
    fontSize: fontSize.md,
  },
  switchText: {
    color: colors.red,
    fontSize: fontSize.sm,
    textAlign: "center",
  },
});
