// ─────────────────────────────────────────────
// Forgot Password Screen
// ─────────────────────────────────────────────

import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  ActivityIndicator,
  Alert,
  StatusBar,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { forgotPassword } from '../api';
import { Colors, Spacing, Radius, Elevation } from '@/constants/theme';

export default function ForgotPasswordScreen() {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [focusedField, setFocusedField] = useState(false);

  const handleSubmit = useCallback(async () => {
    if (!email.trim()) {
      Alert.alert('Required', 'Please enter your registered email address.');
      return;
    }
    setIsLoading(true);
    try {
      await forgotPassword({ email: email.trim() });
      setSent(true);
    } catch (err: any) {
      Alert.alert(
        'Error',
        err?.response?.data?.message ?? 'Could not send reset link. Please try again.',
      );
    } finally {
      setIsLoading(false);
    }
  }, [email]);

  return (
    <KeyboardAvoidingView
      style={styles.root}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <StatusBar barStyle="light-content" backgroundColor={Colors.primary} />

      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* ── Header ── */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <Ionicons name="arrow-back" size={22} color={Colors.onPrimary} />
          </TouchableOpacity>
          <View style={styles.iconWrapper}>
            <Ionicons name="key-outline" size={36} color={Colors.secondary} />
          </View>
          <Text style={styles.brandName}>mUdhaar</Text>
          <Text style={styles.brandTagline}>Reset Password</Text>
        </View>

        {/* ── Card ── */}
        <View style={styles.card}>
          {sent ? (
            // ── Success state ──
            <View style={styles.successContainer}>
              <View style={styles.successIcon}>
                <Ionicons name="checkmark-circle" size={56} color={Colors.secondary} />
              </View>
              <Text style={styles.successTitle}>Email Sent!</Text>
              <Text style={styles.successText}>
                We've sent a password reset link to{' '}
                <Text style={{ fontWeight: '700', color: Colors.onSurface }}>{email}</Text>.
                {'\n\n'}Check your inbox and follow the instructions.
              </Text>
              <TouchableOpacity
                style={styles.backToLoginButton}
                onPress={() => router.replace('/(auth)/login')}
              >
                <Text style={styles.backToLoginText}>Back to Sign In</Text>
              </TouchableOpacity>
            </View>
          ) : (
            // ── Form state ──
            <>
              <Text style={styles.formTitle}>Forgot Password?</Text>
              <Text style={styles.formSubtitle}>
                Enter your registered email and we'll send you a link to reset your password.
              </Text>

              <View style={styles.fieldWrapper}>
                <Text style={styles.label}>Email Address</Text>
                <View style={[styles.inputContainer, focusedField && styles.inputContainerFocused]}>
                  <Ionicons
                    name="mail-outline"
                    size={18}
                    color={focusedField ? Colors.primary : Colors.onSurfaceVariant}
                    style={styles.inputIcon}
                  />
                  <TextInput
                    id="forgot-password-email"
                    style={styles.input}
                    value={email}
                    onChangeText={setEmail}
                    placeholder="Enter your email"
                    placeholderTextColor={Colors.onSurfaceVariant}
                    autoCapitalize="none"
                    keyboardType="email-address"
                    returnKeyType="done"
                    onSubmitEditing={handleSubmit}
                    onFocus={() => setFocusedField(true)}
                    onBlur={() => setFocusedField(false)}
                  />
                </View>
              </View>

              <TouchableOpacity
                id="forgot-password-submit"
                style={[styles.submitButton, isLoading && styles.submitButtonDisabled]}
                onPress={handleSubmit}
                disabled={isLoading}
                activeOpacity={0.85}
              >
                {isLoading ? (
                  <ActivityIndicator color={Colors.onPrimary} size="small" />
                ) : (
                  <Text style={styles.submitButtonText}>Send Reset Link</Text>
                )}
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => router.back()}
              >
                <Text style={styles.cancelButtonText}>Back to Sign In</Text>
              </TouchableOpacity>
            </>
          )}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.primary },
  scroll: { flexGrow: 1 },

  header: {
    alignItems: 'center',
    paddingTop: 60,
    paddingBottom: 36,
    paddingHorizontal: Spacing.containerPadding,
    backgroundColor: Colors.primary,
  },
  backButton: {
    position: 'absolute',
    top: 56,
    left: Spacing.containerPadding,
    padding: 4,
  },
  iconWrapper: {
    width: 72,
    height: 72,
    borderRadius: Radius.full,
    backgroundColor: 'rgba(255,255,255,0.08)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
  },
  brandName: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.onPrimary,
    letterSpacing: -0.5,
    marginBottom: 4,
  },
  brandTagline: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.secondary,
  },

  card: {
    flex: 1,
    backgroundColor: Colors.surfaceContainerLowest,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingTop: Spacing.xl,
    paddingHorizontal: Spacing.containerPadding + 4,
    paddingBottom: Spacing.xl,
    ...Elevation.modal,
  },
  formTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.onSurface,
    marginBottom: Spacing.sm,
  },
  formSubtitle: {
    fontSize: 14,
    color: Colors.onSurfaceVariant,
    lineHeight: 20,
    marginBottom: Spacing.lg,
  },

  fieldWrapper: { marginBottom: Spacing.md },
  label: { fontSize: 13, fontWeight: '600', color: Colors.onSurface, marginBottom: 6 },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: Colors.outlineVariant,
    borderRadius: Radius.md,
    backgroundColor: Colors.surfaceContainerLowest,
    paddingHorizontal: Spacing.sm + 4,
    minHeight: 52,
  },
  inputContainerFocused: {
    borderColor: Colors.primary,
    backgroundColor: Colors.surfaceContainerLow,
  },
  inputIcon: { marginRight: 10 },
  input: { flex: 1, fontSize: 15, color: Colors.onSurface, paddingVertical: 0 },

  submitButton: {
    backgroundColor: Colors.primary,
    borderRadius: Radius.md,
    minHeight: 52,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: Spacing.sm,
    marginBottom: Spacing.md,
    ...Elevation.card,
  },
  submitButtonDisabled: { opacity: 0.65 },
  submitButtonText: { fontSize: 16, fontWeight: '700', color: Colors.onPrimary },

  cancelButton: {
    alignItems: 'center',
    paddingVertical: Spacing.sm,
  },
  cancelButtonText: { fontSize: 14, fontWeight: '600', color: Colors.primary },

  // ── Success ──
  successContainer: { alignItems: 'center', paddingTop: Spacing.xl },
  successIcon: { marginBottom: Spacing.lg },
  successTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.onSurface,
    marginBottom: Spacing.md,
  },
  successText: {
    fontSize: 14,
    color: Colors.onSurfaceVariant,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: Spacing.xl,
  },
  backToLoginButton: {
    backgroundColor: Colors.primary,
    borderRadius: Radius.md,
    minHeight: 52,
    paddingHorizontal: Spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
    ...Elevation.card,
  },
  backToLoginText: { fontSize: 16, fontWeight: '700', color: Colors.onPrimary },
});
