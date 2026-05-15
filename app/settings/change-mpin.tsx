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
} from 'react-native';
import { Colors, Spacing, Radius, Typography, ComponentTokens } from '@/constants/theme';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { router } from 'expo-router';
import apiClient from '@/src/api/client';

export default function ChangeMPinScreen() {
  const [oldMPin, setOldMPin] = useState('');
  const [newMPin, setNewMPin] = useState('');
  const [confirmMPin, setConfirmMPin] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleUpdate = async () => {
    if (oldMPin.length !== 4 || newMPin.length !== 4 || confirmMPin.length !== 4) {
      Alert.alert('Error', 'MPIN must be 4 digits');
      return;
    }
    if (newMPin !== confirmMPin) {
      Alert.alert('Error', 'New MPINs do not match');
      return;
    }

    setIsLoading(true);
    try {
      await apiClient.post('/api/v1/user/change-mpin', {
        oldMPin,
        newMPin,
      });
      Alert.alert('Success', 'MPIN updated successfully', [
        { text: 'OK', onPress: () => router.back() }
      ]);
    } catch (error: any) {
      Alert.alert('Error', error.response?.data?.message || 'Failed to update MPIN');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <IconSymbol name="chevron.left" size={24} color={Colors.onBackground} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Change MPIN</Text>
        <View style={{ width: 40 }} />
      </View>

      <View style={styles.content}>
        <View style={styles.formCard}>
          <Text style={styles.infoText}>Your 4-digit MPIN is used for quick access and verifying transactions.</Text>
          
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Current MPIN</Text>
            <TextInput
              style={styles.input}
              keyboardType="number-pad"
              maxLength={4}
              secureTextEntry
              value={oldMPin}
              onChangeText={setOldMPin}
              placeholder="0 0 0 0"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>New 4-Digit MPIN</Text>
            <TextInput
              style={styles.input}
              keyboardType="number-pad"
              maxLength={4}
              secureTextEntry
              value={newMPin}
              onChangeText={setNewMPin}
              placeholder="0 0 0 0"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Confirm New MPIN</Text>
            <TextInput
              style={styles.input}
              keyboardType="number-pad"
              maxLength={4}
              secureTextEntry
              value={confirmMPin}
              onChangeText={setConfirmMPin}
              placeholder="0 0 0 0"
            />
          </View>

          <TouchableOpacity
            style={[styles.saveButton, isLoading && { opacity: 0.7 }]}
            onPress={handleUpdate}
            disabled={isLoading}
          >
            {isLoading ? (
              <ActivityIndicator color={Colors.white} />
            ) : (
              <Text style={styles.saveButtonText}>Update MPIN</Text>
            )}
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 20, paddingTop: 40 },
  backButton: { padding: 8 },
  headerTitle: { ...Typography.titleSm, color: Colors.onBackground },
  content: { padding: 20 },
  infoText: { ...Typography.bodySm, color: Colors.onSurfaceVariant, marginBottom: 12, textAlign: 'center' },
  formCard: { backgroundColor: Colors.white, padding: 24, borderRadius: 16, gap: 20 },
  inputGroup: { gap: 8 },
  label: { ...Typography.labelCaps, color: Colors.onSurfaceVariant },
  input: { ...ComponentTokens.input, textAlign: 'center', letterSpacing: 10, fontSize: 24 },
  saveButton: { backgroundColor: Colors.primary, padding: 16, borderRadius: 12, alignItems: 'center', marginTop: 12 },
  saveButtonText: { color: Colors.white, fontWeight: '700', fontSize: 16 },
});
