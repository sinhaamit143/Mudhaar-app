// app/settings/change-password.tsx
import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  SafeAreaView,
  StatusBar,
  Platform,
  KeyboardAvoidingView,
  ScrollView,
} from 'react-native';
import { Colors, Spacing, Radius, Typography, ComponentTokens, Elevation } from '@/constants/theme';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import apiClient from '@/src/api/client';

export default function ChangePasswordScreen() {
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleUpdate = async () => {
    if (!oldPassword || !newPassword || !confirmPassword) {
      Alert.alert('Error', 'All fields are required');
      return;
    }
    if (newPassword !== confirmPassword) {
      Alert.alert('Error', 'New passwords do not match');
      return;
    }
    if (newPassword.length < 8) {
      Alert.alert('Error', 'Password must be at least 8 characters');
      return;
    }

    setIsLoading(true);
    try {
      await apiClient.post('/api/v1/user/change-password', {
        oldPassword,
        newPassword,
      });
      Alert.alert('Success', 'Password updated successfully', [
        { text: 'OK', onPress: () => router.back() }
      ]);
    } catch (error: any) {
      Alert.alert('Error', error.response?.data?.message || 'Failed to update password');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      {/* Premium Header */}
      <View style={styles.headerContainer}>
        <LinearGradient
          colors={[Colors.primary, '#1e3a8a']}
          style={styles.headerGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <SafeAreaView style={styles.headerSafe}>
            <View style={styles.headerTop}>
              <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                <IconSymbol name="chevron.left" size={24} color={Colors.white} />
              </TouchableOpacity>
              <Text style={styles.headerTitle}>Change Password</Text>
              <View style={{ width: 40 }} />
            </View>
            <View style={styles.headerInfo}>
              <Text style={styles.headerSubtitle}>Keep your account secure with a strong password</Text>
            </View>
          </SafeAreaView>
        </LinearGradient>
      </View>

      <KeyboardAvoidingView 
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <View style={styles.formCard}>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Old Password</Text>
              <TextInput
                style={styles.input}
                secureTextEntry
                value={oldPassword}
                onChangeText={setOldPassword}
                placeholder="••••••••"
                placeholderTextColor={Colors.slate400}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>New Password</Text>
              <TextInput
                style={styles.input}
                secureTextEntry
                value={newPassword}
                onChangeText={setNewPassword}
                placeholder="Minimum 8 characters"
                placeholderTextColor={Colors.slate400}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Confirm New Password</Text>
              <TextInput
                style={styles.input}
                secureTextEntry
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                placeholder="••••••••"
                placeholderTextColor={Colors.slate400}
              />
            </View>

            <TouchableOpacity
              style={[styles.saveButton, isLoading && { opacity: 0.7 }]}
              onPress={handleUpdate}
              disabled={isLoading}
              activeOpacity={0.8}
            >
              {isLoading ? (
                <ActivityIndicator color={Colors.white} />
              ) : (
                <Text style={styles.saveButtonText}>Update Password</Text>
              )}
            </TouchableOpacity>
          </View>
          
          <View style={styles.infoBox}>
            <IconSymbol name="lock.fill" size={20} color={Colors.onSurfaceVariant} />
            <Text style={styles.infoText}>
              Your password must be at least 8 characters long and contain letters, numbers, and special characters for maximum security.
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  headerContainer: {
    backgroundColor: Colors.primary,
  },
  headerGradient: {
    paddingBottom: Spacing.xl,
    borderBottomLeftRadius: Radius.xl,
    borderBottomRightRadius: Radius.xl,
  },
  headerSafe: {
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: { ...Typography.titleSm, color: Colors.white, fontWeight: 'bold' },
  headerInfo: {
    paddingHorizontal: Spacing.lg,
    marginTop: Spacing.sm,
  },
  headerSubtitle: { ...Typography.bodySm, color: 'rgba(255,255,255,0.8)' },
  scrollContent: { padding: 20, paddingTop: 30 },
  formCard: { 
    backgroundColor: Colors.white, 
    padding: 24, 
    borderRadius: 24, 
    gap: 20,
    ...Elevation.card,
    borderWidth: 1,
    borderColor: Colors.slate50,
  },
  inputGroup: { gap: 8 },
  label: { ...Typography.labelCaps, color: Colors.onSurfaceVariant, fontWeight: '700' },
  input: { 
    ...ComponentTokens.input,
    backgroundColor: Colors.slate50,
    borderColor: Colors.slate100,
    height: 52,
  },
  saveButton: { 
    backgroundColor: Colors.primary, 
    padding: 16, 
    borderRadius: Radius.md, 
    alignItems: 'center', 
    marginTop: 12,
    ...Elevation.card,
  },
  saveButtonText: { color: Colors.white, fontWeight: '700', fontSize: 16 },
  infoBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.slate100,
    padding: 16,
    borderRadius: 16,
    marginTop: 24,
    gap: 12,
  },
  infoText: {
    flex: 1,
    ...Typography.bodySm,
    color: Colors.onSurfaceVariant,
    lineHeight: 18,
  }
});
