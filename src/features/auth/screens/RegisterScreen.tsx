// ─────────────────────────────────────────────
// Register Screen — Premium Sign Up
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
import { Colors, Spacing, Radius, Typography, Elevation } from '@/constants/theme';
import { useAuthStore } from '@/src/store/authStore';
import ReCaptchaModal from '@/src/components/ReCaptchaModal';
import { register } from '../api';

export default function RegisterScreen() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showCaptcha, setShowCaptcha] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    mobileNumber: '',
    password: '',
    confirmPassword: '',
  });
  const [focusedField, setFocusedField] = useState<'firstName' | 'lastName' | 'email' | 'mobileNumber' | 'password' | 'confirmPassword' | null>(null);

  const handleSignUpPress = () => {
    if (!firstName || !lastName || !email || !mobileNumber || !password || !confirmPassword) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }

    // Show Captcha Modal first
    setShowCaptcha(true);
  };

  const handleCaptchaVerify = async (token: string) => {
    setShowCaptcha(false);
    setIsLoading(true);
    try {
      await register({
        id: 0,
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        email: email.trim(),
        mobileNumber: mobileNumber.trim(),
        password,
        captchResponse: token, // Real token from reCAPTCHA
      });

      setIsLoading(false);
      Alert.alert('Success', 'Account created successfully. Please login.', [
        { text: 'OK', onPress: () => router.replace('/(auth)/login') },
      ]);
    } catch (err: any) {
      setIsLoading(false);
      const message = err?.response?.data?.message ?? err?.message ?? 'Registration failed.';
      Alert.alert('Registration Error', message);
    }
  };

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
          <View style={styles.iconWrapper}>
            <Ionicons name="person-add" size={36} color={Colors.secondary} />
          </View>
          <Text style={styles.brandName}>Join mUdhaar</Text>
          <Text style={styles.brandTagline}>Create Your Business Account</Text>
        </View>

        {/* ── Form Card ── */}
        <View style={styles.card}>
          <Text style={styles.formTitle}>Sign Up</Text>

          {/* First Name field */}
          <View style={styles.fieldWrapper}>
            <Text style={styles.label}>First Name</Text>
            <View
              style={[
                styles.inputContainer,
                focusedField === 'firstName' && styles.inputContainerFocused,
              ]}
            >
              <Ionicons
                name="person-outline"
                size={18}
                color={focusedField === 'firstName' ? Colors.primary : Colors.onSurfaceVariant}
                style={styles.inputIcon}
              />
              <TextInput
                style={styles.input}
                value={firstName}
                onChangeText={setFirstName}
                placeholder="e.g. John"
                placeholderTextColor={Colors.onSurfaceVariant}
                autoCapitalize="words"
                autoComplete="off"
                onFocus={() => setFocusedField('firstName')}
                onBlur={() => setFocusedField(null)}
              />
            </View>
          </View>

          {/* Last Name field */}
          <View style={styles.fieldWrapper}>
            <Text style={styles.label}>Last Name</Text>
            <View
              style={[
                styles.inputContainer,
                focusedField === 'lastName' && styles.inputContainerFocused,
              ]}
            >
              <Ionicons
                name="person-outline"
                size={18}
                color={focusedField === 'lastName' ? Colors.primary : Colors.onSurfaceVariant}
                style={styles.inputIcon}
              />
              <TextInput
                style={styles.input}
                value={lastName}
                onChangeText={setLastName}
                placeholder="e.g. Doe"
                placeholderTextColor={Colors.onSurfaceVariant}
                autoCapitalize="words"
                autoComplete="off"
                onFocus={() => setFocusedField('lastName')}
                onBlur={() => setFocusedField(null)}
              />
            </View>
          </View>

          {/* Email field */}
          <View style={styles.fieldWrapper}>
            <Text style={styles.label}>Email Address</Text>
            <View
              style={[
                styles.inputContainer,
                focusedField === 'email' && styles.inputContainerFocused,
              ]}
            >
              <Ionicons
                name="mail-outline"
                size={18}
                color={focusedField === 'email' ? Colors.primary : Colors.onSurfaceVariant}
                style={styles.inputIcon}
              />
              <TextInput
                style={styles.input}
                value={email}
                onChangeText={setEmail}
                placeholder="Enter your email"
                placeholderTextColor={Colors.onSurfaceVariant}
                autoCapitalize="none"
                autoComplete="off"
                keyboardType="email-address"
                onFocus={() => setFocusedField('email')}
                onBlur={() => setFocusedField(null)}
              />
            </View>
          </View>

          {/* Mobile Number field */}
          <View style={styles.fieldWrapper}>
            <Text style={styles.label}>Mobile Number</Text>
            <View
              style={[
                styles.inputContainer,
                focusedField === 'mobileNumber' && styles.inputContainerFocused,
              ]}
            >
              <Ionicons
                name="call-outline"
                size={18}
                color={focusedField === 'mobileNumber' ? Colors.primary : Colors.onSurfaceVariant}
                style={styles.inputIcon}
              />
              <TextInput
                style={styles.input}
                value={mobileNumber}
                onChangeText={setMobileNumber}
                placeholder="Enter mobile number"
                placeholderTextColor={Colors.onSurfaceVariant}
                autoComplete="off"
                keyboardType="phone-pad"
                onFocus={() => setFocusedField('mobileNumber')}
                onBlur={() => setFocusedField(null)}
              />
            </View>
          </View>

          {/* Password field */}
          <View style={styles.fieldWrapper}>
            <Text style={styles.label}>Password</Text>
            <View
              style={[
                styles.inputContainer,
                focusedField === 'password' && styles.inputContainerFocused,
              ]}
            >
              <Ionicons
                name="lock-closed-outline"
                size={18}
                color={focusedField === 'password' ? Colors.primary : Colors.onSurfaceVariant}
                style={styles.inputIcon}
              />
              <TextInput
                style={styles.input}
                value={password}
                onChangeText={setPassword}
                placeholder="Min 8 characters"
                placeholderTextColor={Colors.onSurfaceVariant}
                autoComplete="off"
                secureTextEntry={!showPassword}
                onFocus={() => setFocusedField('password')}
                onBlur={() => setFocusedField(null)}
              />
            </View>
          </View>

          {/* Confirm Password field */}
          <View style={styles.fieldWrapper}>
            <Text style={styles.label}>Confirm Password</Text>
            <View
              style={[
                styles.inputContainer,
                focusedField === 'confirmPassword' && styles.inputContainerFocused,
              ]}
            >
              <Ionicons
                name="checkmark-circle-outline"
                size={18}
                color={focusedField === 'confirmPassword' ? Colors.primary : Colors.onSurfaceVariant}
                style={styles.inputIcon}
              />
              <TextInput
                style={styles.input}
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                placeholder="Re-enter password"
                placeholderTextColor={Colors.onSurfaceVariant}
                autoComplete="off"
                secureTextEntry={!showPassword}
                onFocus={() => setFocusedField('confirmPassword')}
                onBlur={() => setFocusedField(null)}
              />
            </View>
          </View>

          {/* Sign Up button */}
          <TouchableOpacity 
            style={[styles.signUpButton, isLoading && styles.signUpButtonDisabled]} 
            onPress={handleSignUpPress}
            disabled={isLoading}
          >
            {isLoading ? (
              <ActivityIndicator color={Colors.onPrimary} />
            ) : (
              <Text style={styles.signUpButtonText}>Create Account</Text>
            )}
          </TouchableOpacity>

          <ReCaptchaModal
            visible={showCaptcha}
            siteKey="6LeQJyUsAAAAAGYiWLfG76s3NhyMtSrDx84vR8kF"
            baseUrl="https://mudhaar.com"
            onVerify={handleCaptchaVerify}
            onClose={() => setShowCaptcha(false)}
          />

          {/* Login link */}
          <View style={styles.loginRow}>
            <Text style={styles.loginText}>Already have an account? </Text>
            <TouchableOpacity onPress={() => router.replace('/(auth)/login')}>
              <Text style={styles.loginLink}>Sign In</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* ── Footer ── */}
        <Text style={styles.footer}>
          By signing up, you agree to our Terms of Service and Privacy Policy.
        </Text>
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
    paddingBottom: 30,
    paddingHorizontal: Spacing.containerPadding,
    backgroundColor: Colors.primary,
  },
  iconWrapper: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(255,255,255,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  brandName: { fontSize: 28, fontWeight: '700', color: Colors.white, marginBottom: 4 },
  brandTagline: { fontSize: 14, color: Colors.secondary, fontWeight: '600' },
  card: {
    flex: 1,
    backgroundColor: Colors.white,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    padding: 24,
    ...Elevation.modal,
  },
  formTitle: { fontSize: 22, fontWeight: '700', color: Colors.onSurface, marginBottom: 24 },
  fieldWrapper: { marginBottom: 16 },
  label: { fontSize: 13, fontWeight: '600', color: Colors.onSurface, marginBottom: 8 },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: Colors.outlineVariant,
    borderRadius: 12,
    paddingHorizontal: 12,
    minHeight: 52,
  },
  inputContainerFocused: { borderColor: Colors.primary, backgroundColor: Colors.slate50 },
  inputIcon: { marginRight: 10 },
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
  signUpButton: {
    backgroundColor: Colors.primary,
    borderRadius: 12,
    minHeight: 52,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
    marginBottom: 20,
    ...Elevation.card,
  },
  signUpButtonDisabled: { opacity: 0.6 },
  signUpButtonText: { fontSize: 16, fontWeight: '700', color: Colors.white },
  loginRow: { flexDirection: 'row', justifyContent: 'center', marginBottom: 20 },
  loginText: { color: Colors.onSurfaceVariant, fontSize: 14 },
  loginLink: { color: Colors.primary, fontSize: 14, fontWeight: '700' },
  footer: {
    textAlign: 'center',
    fontSize: 11,
    color: 'rgba(0,0,0,0.4)',
    padding: 24,
    backgroundColor: Colors.white,
  },
});
