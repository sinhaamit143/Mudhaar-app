// src/features/customers/screens/AddCustomerScreen.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  ActivityIndicator,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { Colors, Spacing, Radius, Typography, Elevation, ComponentTokens } from '@/constants/theme';
import { useCustomers } from '../hooks/useCustomers';
import type { Customer } from '../types';

export const AddCustomerScreen: React.FC = () => {
  const params = useLocalSearchParams();
  const isEditing = !!params.id;
  const { addCustomer, editCustomer, isLoading, error: apiError } = useCustomers();
  
  const [formData, setFormData] = useState<Partial<Customer>>({
    firstName: (params.firstName as string) || '',
    lastName: (params.lastName as string) || '',
    mobileNumber: (params.mobileNumber as string) || '',
    userType: (params.userType as string) || 'Regular',
    gender: (params.gender as string) || 'Male',
    isActive: params.isActive === 'false' ? false : true,
  });

  const [validationError, setValidationError] = useState('');

  const handleSave = async () => {
    setValidationError('');
    
    if (!formData.firstName?.trim() || !formData.lastName?.trim()) {
      setValidationError('First and last name are required');
      return;
    }
    if (!formData.mobileNumber?.trim()) {
      setValidationError('Mobile number is required');
      return;
    }

    try {
      if (isEditing) {
        await editCustomer({ ...formData, id: Number(params.id) } as Customer);
      } else {
        await addCustomer(formData as Omit<Customer, 'id'>);
      }
      router.back();
    } catch (err) {
      // Error is handled by hook
    }
  };

  const renderOption = (label: string, field: keyof Customer, value: string) => {
    const isSelected = formData[field] === value;
    return (
      <TouchableOpacity
        style={[styles.option, isSelected && styles.optionSelected]}
        onPress={() => setFormData(prev => ({ ...prev, [field]: value }))}
      >
        <Text style={[styles.optionText, isSelected && styles.optionTextSelected]}>{label}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <KeyboardAvoidingView 
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color={Colors.onSurface} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>{isEditing ? 'Edit Customer' : 'Add New Customer'}</Text>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <View style={styles.formContainer}>
            <View style={styles.row}>
              <View style={[styles.inputGroup, { flex: 1 }]}>
                <Text style={styles.label}>First Name *</Text>
                <TextInput
                  style={styles.input}
                  placeholder="John"
                  value={formData.firstName}
                  onChangeText={(text) => setFormData(prev => ({ ...prev, firstName: text }))}
                />
              </View>
              <View style={[styles.inputGroup, { flex: 1, marginLeft: 12 }]}>
                <Text style={styles.label}>Last Name *</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Doe"
                  value={formData.lastName}
                  onChangeText={(text) => setFormData(prev => ({ ...prev, lastName: text }))}
                />
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Mobile Number *</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter mobile number"
                value={formData.mobileNumber}
                onChangeText={(text) => setFormData(prev => ({ ...prev, mobileNumber: text }))}
                keyboardType="phone-pad"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Gender</Text>
              <View style={styles.optionsRow}>
                {renderOption('Male', 'gender', 'Male')}
                {renderOption('Female', 'gender', 'Female')}
                {renderOption('Other', 'gender', 'Other')}
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>User Type</Text>
              <View style={styles.optionsRow}>
                {renderOption('Regular', 'userType', 'Regular')}
                {renderOption('Premium', 'userType', 'Premium')}
                {renderOption('Staff', 'userType', 'Staff')}
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Status</Text>
              <TouchableOpacity 
                style={styles.statusToggle}
                onPress={() => setFormData(prev => ({ ...prev, isActive: !prev.isActive }))}
              >
                <Ionicons 
                  name={formData.isActive ? "checkbox" : "square-outline"} 
                  size={24} 
                  color={formData.isActive ? Colors.primary : Colors.onSurfaceVariant} 
                />
                <Text style={styles.statusText}>{formData.isActive ? 'Active' : 'Inactive'}</Text>
              </TouchableOpacity>
            </View>

            {(apiError || validationError) && (
              <View style={styles.errorContainer}>
                <Ionicons name="alert-circle" size={20} color={Colors.error} />
                <Text style={styles.errorText}>{validationError || apiError}</Text>
              </View>
            )}
          </View>
        </ScrollView>

        <View style={styles.footer}>
          <TouchableOpacity 
            style={[styles.button, isLoading && styles.buttonDisabled]} 
            onPress={handleSave}
            disabled={isLoading}
          >
            {isLoading ? (
              <ActivityIndicator color={Colors.white} />
            ) : (
              <Text style={styles.buttonText}>{isEditing ? 'Update Details' : 'Save Customer'}</Text>
            )}
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Colors.background },
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.sm,
    backgroundColor: Colors.background,
  },
  backButton: { width: 40, height: 40, justifyContent: 'center' },
  headerTitle: { ...Typography.titleSm, color: Colors.onSurface },
  scrollContent: { padding: Spacing.md },
  formContainer: {
    backgroundColor: Colors.white,
    padding: Spacing.lg,
    borderRadius: Radius.lg,
    ...Elevation.card,
  },
  row: { flexDirection: 'row' },
  inputGroup: { marginBottom: Spacing.md },
  label: { ...Typography.labelCaps, color: Colors.onSurfaceVariant, marginBottom: Spacing.xs },
  input: { ...ComponentTokens.input },
  optionsRow: { flexDirection: 'row', gap: 8, marginTop: 4 },
  option: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.outlineVariant,
    alignItems: 'center',
    backgroundColor: Colors.surfaceContainerLow,
  },
  optionSelected: {
    backgroundColor: Colors.primary + '15',
    borderColor: Colors.primary,
  },
  optionText: { ...Typography.bodySm, color: Colors.onSurfaceVariant },
  optionTextSelected: { color: Colors.primary, fontWeight: '600' },
  statusToggle: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 8 },
  statusText: { ...Typography.bodyMd, color: Colors.onSurface },
  errorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.error + '10',
    padding: Spacing.md,
    borderRadius: Radius.md,
    marginTop: Spacing.sm,
    gap: Spacing.sm,
  },
  errorText: { ...Typography.bodySm, color: Colors.error, flex: 1 },
  footer: { padding: Spacing.md, backgroundColor: Colors.white, borderTopWidth: 1, borderTopColor: Colors.slate100 },
  button: { ...ComponentTokens.buttonPrimary, backgroundColor: Colors.primary },
  buttonDisabled: { opacity: 0.7 },
  buttonText: { ...Typography.bodyMd, fontWeight: '700', color: Colors.onPrimary },
});
