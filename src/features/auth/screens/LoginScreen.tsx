// ─────────────────────────────────────────────
// Login Screen — matches Stitch "LedgeVault / Secure Access" design
// Deep Navy header · White card form · Emerald accent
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
import { useAuthStore } from '../../../store/authStore';
import { Colors, Spacing, Radius, Typography, Elevation } from '@/constants/theme';

export default function LoginScreen() {
  const { login, isLoading, error, clearError } = useAuthStore();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [mPin, setMPin] = useState('');
  const [loginType, setLoginType] = useState<'password' | 'mpin'>('password');
  const [showPassword, setShowPassword] = useState(false);
  const [focusedField, setFocusedField] = useState<'username' | 'password' | 'mPin' | null>(null);

  const handleLogin = useCallback(async () => {
    if (!username.trim()) {
      Alert.alert('Required', 'Please enter your username or email.');
      return;
    }

    if (loginType === 'password') {
      if (!password) {
        Alert.alert('Required', 'Please enter your password.');
        return;
      }
      clearError();
      await login({ 
        userName: username.trim(), 
        password, 
        type: 'password' 
      });
    } else {
      if (!mPin || mPin.length < 4) {
        Alert.alert('Required', 'Please enter your 4-digit Security PIN.');
        return;
      }
      clearError();
      await login({ 
        userName: username.trim(), 
        password: '', // Password not used for mPin login type
        mPin, 
        type: 'mpin' 
      });
    }
    
    
    // Use a small timeout to ensure navigation system is ready
    setTimeout(() => {
      router.replace('/(tabs)');
    }, 100);
  }, [username, password, mPin, loginType, login, clearError]);

  const handleForgotPassword = useCallback(() => {
    router.push('/forgot-password');
  }, []);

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
        {/* ── Hero Header ── */}
        <View style={styles.header}>
          {/* Shield / lock icon */}
          <View style={styles.iconWrapper}>
            <Ionicons name="shield-checkmark" size={36} color={Colors.secondary} />
          </View>

          <Text style={styles.brandName}>mUdhaar</Text>
          <Text style={styles.brandTagline}>Secure Access</Text>
          <Text style={styles.brandSubtext}>
            Institutional-grade ledger management
          </Text>
        </View>

        {/* ── Form Card ── */}
        <View style={styles.card}>
          <View style={styles.formHeader}>
            <Text style={styles.formTitle}>Sign In</Text>
            
            {/* Login Type Toggle */}
            <View style={styles.toggleContainer}>
              <TouchableOpacity 
                onPress={() => setLoginType('password')}
                style={[styles.toggleButton, loginType === 'password' && styles.toggleButtonActive]}
              >
                <Text style={[styles.toggleButtonText, loginType === 'password' && styles.toggleButtonTextActive]}>Password</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                onPress={() => setLoginType('mpin')}
                style={[styles.toggleButton, loginType === 'mpin' && styles.toggleButtonActive]}
              >
                <Text style={[styles.toggleButtonText, loginType === 'mpin' && styles.toggleButtonTextActive]}>mPIN</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Error banner */}
          {error ? (
            <View style={styles.errorBanner}>
              <Ionicons name="alert-circle-outline" size={16} color={Colors.onErrorContainer} />
              <Text style={styles.errorText}>{error}</Text>
            </View>
          ) : null}

          {/* Username field */}
          <View style={styles.fieldWrapper}>
            <Text style={styles.label}>Username / Email</Text>
            <View
              style={[
                styles.inputContainer,
                focusedField === 'username' && styles.inputContainerFocused,
              ]}
            >
              <Ionicons
                name="person-outline"
                size={18}
                color={
                  focusedField === 'username'
                    ? Colors.primary
                    : Colors.onSurfaceVariant
                }
                style={styles.inputIcon}
              />
              <TextInput
                style={styles.input}
                value={username}
                onChangeText={setUsername}
                placeholder="Enter your username"
                placeholderTextColor={Colors.onSurfaceVariant}
                autoCapitalize="none"
                autoCorrect={false}
                autoComplete="off"
                keyboardType="email-address"
                returnKeyType="next"
                onFocus={() => setFocusedField('username')}
                onBlur={() => setFocusedField(null)}
              />
            </View>
          </View>

          {/* Password field - only if password type */}
          {loginType === 'password' && (
            <View style={styles.fieldWrapper}>
              <View style={styles.labelRow}>
                <Text style={styles.label}>Password</Text>
                <TouchableOpacity onPress={handleForgotPassword} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
                  <Text style={styles.forgotLink}>Forgot Password?</Text>
                </TouchableOpacity>
              </View>
              <View
                style={[
                  styles.inputContainer,
                  focusedField === 'password' && styles.inputContainerFocused,
                ]}
              >
                <Ionicons
                  name="lock-closed-outline"
                  size={18}
                  color={
                    focusedField === 'password'
                      ? Colors.primary
                      : Colors.onSurfaceVariant
                  }
                  style={styles.inputIcon}
                />
                <TextInput
                  style={[styles.input, styles.inputFlex]}
                  value={password}
                  onChangeText={setPassword}
                  placeholder="Enter your password"
                  placeholderTextColor={Colors.onSurfaceVariant}
                  autoComplete="off"
                  secureTextEntry={!showPassword}
                  returnKeyType="done"
                  onSubmitEditing={handleLogin}
                  onFocus={() => setFocusedField('password')}
                  onBlur={() => setFocusedField(null)}
                />
                <TouchableOpacity
                  onPress={() => setShowPassword(v => !v)}
                  hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                  style={styles.eyeButton}
                >
                  <Ionicons
                    name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                    size={18}
                    color={Colors.onSurfaceVariant}
                  />
                </TouchableOpacity>
              </View>
            </View>
          )}

          {/* Security PIN (mPin) field - only if mpin type */}
          {loginType === 'mpin' && (
            <View style={styles.fieldWrapper}>
              <View style={styles.labelRow}>
                <Text style={styles.label}>Security PIN (mPin)</Text>
                <TouchableOpacity onPress={() => Alert.alert('Forgot mPIN', 'Please contact support to reset your mPIN.')}>
                  <Text style={styles.forgotLink}>Forgot mPIN?</Text>
                </TouchableOpacity>
              </View>
              <View
                style={[
                  styles.inputContainer,
                  focusedField === 'mPin' && styles.inputContainerFocused,
                ]}
              >
                <Ionicons
                  name="apps-outline"
                  size={18}
                  color={
                    focusedField === 'mPin'
                      ? Colors.primary
                      : Colors.onSurfaceVariant
                  }
                  style={styles.inputIcon}
                />
                <TextInput
                  style={styles.input}
                  value={mPin}
                  onChangeText={(val) => setMPin(val.replace(/[^0-9]/g, '').slice(0, 4))}
                  placeholder="4-digit PIN"
                  placeholderTextColor={Colors.onSurfaceVariant}
                  autoComplete="off"
                  keyboardType="number-pad"
                  secureTextEntry
                  maxLength={4}
                  returnKeyType="done"
                  onSubmitEditing={handleLogin}
                  onFocus={() => setFocusedField('mPin')}
                  onBlur={() => setFocusedField(null)}
                />
              </View>
            </View>
          )}

          {/* Sign In button */}
          <TouchableOpacity
            id="login-submit-button"
            style={[styles.signInButton, isLoading && styles.signInButtonDisabled]}
            onPress={handleLogin}
            disabled={isLoading}
            activeOpacity={0.85}
          >
            {isLoading ? (
              <ActivityIndicator color={Colors.onPrimary} size="small" />
            ) : (
              <Text style={styles.signInButtonText}>Sign In</Text>
            )}
          </TouchableOpacity>

          {/* SSL Security notice */}
          <View style={styles.securityNotice}>
            <Ionicons name="lock-closed" size={12} color={Colors.onSurfaceVariant} />
            <Text style={styles.securityText}>
              Your connection is encrypted with 256-bit SSL.{' '}
              mUdhaar never stores your raw password.
            </Text>
          </View>

          {/* Sign Up link */}
          <View style={styles.signUpRow}>
            <Text style={styles.signUpText}>Don't have an account? </Text>
            <TouchableOpacity onPress={() => router.push('/(auth)/register')}>
              <Text style={styles.signUpLink}>Create One</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* ── Footer ── */}
        <Text style={styles.footer}>
          © {new Date().getFullYear()} MUDHAAR FINANCIAL SYSTEMS.{'\n'}
          ALL RIGHTS RESERVED.
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.primary,
  },
  scroll: {
    flexGrow: 1,
  },

  // ── Header ──────────────────────────────────
  header: {
    alignItems: 'center',
    paddingTop: 72,
    paddingBottom: 36,
    paddingHorizontal: Spacing.containerPadding,
    backgroundColor: Colors.primary,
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
    fontSize: 32,
    fontWeight: '700',
    color: Colors.onPrimary,
    letterSpacing: -0.5,
    marginBottom: 4,
  },
  brandTagline: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.secondary,
    marginBottom: 6,
    letterSpacing: 0.5,
  },
  brandSubtext: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.55)',
    textAlign: 'center',
  },

  // ── Card ────────────────────────────────────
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
  formHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  formTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.onSurface,
  },
  toggleContainer: {
    flexDirection: 'row',
    backgroundColor: Colors.surfaceContainerLow,
    borderRadius: Radius.full,
    padding: 3,
    borderWidth: 1,
    borderColor: Colors.outlineVariant,
  },
  toggleButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: Radius.full,
  },
  toggleButtonActive: {
    backgroundColor: Colors.secondary,
  },
  toggleButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.onSurfaceVariant,
  },
  toggleButtonTextActive: {
    color: Colors.onSecondary,
  },

  // ── Error Banner ─────────────────────────────
  errorBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: Colors.errorContainer,
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    marginBottom: Spacing.md,
  },
  errorText: {
    flex: 1,
    fontSize: 13,
    color: Colors.onErrorContainer,
    lineHeight: 18,
  },

  // ── Fields ──────────────────────────────────
  fieldWrapper: {
    marginBottom: Spacing.md,
  },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.onSurface,
    marginBottom: 6,
  },
  forgotLink: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.primary,
  },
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
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: Colors.onSurface,
    paddingVertical: 0,
    ...Platform.select({
      web: {
        outlineStyle: 'none',
      } as any,
    }),
  },
  inputFlex: {
    flex: 1,
  },
  eyeButton: {
    paddingLeft: 8,
  },

  // ── Sign In Button ───────────────────────────
  signInButton: {
    backgroundColor: Colors.primary,
    borderRadius: Radius.md,
    minHeight: 52,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: Spacing.sm,
    marginBottom: Spacing.lg,
    ...Elevation.card,
  },
  signInButtonDisabled: {
    opacity: 0.65,
  },
  signInButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.onPrimary,
    letterSpacing: 0.3,
  },

  // ── Security Notice ──────────────────────────
  securityNotice: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 6,
    paddingTop: Spacing.sm,
    borderTopWidth: 1,
    borderTopColor: Colors.outlineVariant,
  },
  securityText: {
    flex: 1,
    fontSize: 11,
    color: Colors.onSurfaceVariant,
    lineHeight: 16,
  },
  signUpRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: Spacing.lg,
    paddingTop: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.slate100,
  },
  signUpText: {
    color: Colors.onSurfaceVariant,
    fontSize: 14,
  },
  signUpLink: {
    color: Colors.primary,
    fontSize: 14,
    fontWeight: '700',
  },

  // ── Footer ──────────────────────────────────
  footer: {
    textAlign: 'center',
    fontSize: 10,
    color: 'rgba(255,255,255,0.3)',
    letterSpacing: 0.5,
    paddingVertical: Spacing.lg,
    paddingHorizontal: Spacing.containerPadding,
    backgroundColor: Colors.surfaceContainerLowest,
  },
});
