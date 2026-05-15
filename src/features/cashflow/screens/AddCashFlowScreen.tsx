// src/features/cashflow/screens/AddCashFlowScreen.tsx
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
import { useCashFlow } from '../hooks/useCashFlow';
import type { CashFlowType } from '../types';

const COMMON_CATEGORIES = ['Sales', 'Salary', 'Rent', 'Bills', 'Supplies', 'Personal'];

export const AddCashFlowScreen: React.FC = () => {
  const { type } = useLocalSearchParams<{ type: string }>();
  const isOutflow = type === 'OUTFLOW';
  const themeColor = isOutflow ? Colors.debit : Colors.credit;
  
  const { addCashFlow } = useCashFlow();

  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSave = async () => {
    setError('');
    
    const parsedAmount = parseFloat(amount);
    if (!amount || isNaN(parsedAmount) || parsedAmount <= 0) {
      setError('Please enter a valid amount');
      return;
    }

    setIsLoading(true);
    try {
      await addCashFlow({
        amount: parsedAmount,
        flowType: (isOutflow ? 'OUTFLOW' : 'INFLOW') as CashFlowType,
        description,
        category,
        date: new Date().toISOString(),
      });
      router.back();
    } catch (err: any) {
      setError(err?.message || 'Failed to save cash flow entry');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <KeyboardAvoidingView 
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Ionicons name="close" size={28} color={Colors.onSurface} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>
            {isOutflow ? 'Cash Out' : 'Cash In'}
          </Text>
          <View style={{ width: 40 }} /> {/* Placeholder */}
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <View style={styles.formContainer}>
            {/* Amount Input */}
            <View style={styles.amountContainer}>
              <Text style={[styles.currencySymbol, { color: themeColor }]}>₹</Text>
              <TextInput
                style={[styles.amountInput, { color: themeColor }]}
                placeholder="0"
                placeholderTextColor={Colors.slate400}
                keyboardType="decimal-pad"
                value={amount}
                onChangeText={setAmount}
                autoFocus
              />
            </View>

            {/* Details Input */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Details / Note</Text>
              <TextInput
                style={styles.input}
                placeholder="What was this for?"
                placeholderTextColor={Colors.slate400}
                value={description}
                onChangeText={setDescription}
              />
            </View>

            {/* Category Input */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Category</Text>
              <TextInput
                style={styles.input}
                placeholder="E.g., Sales, Rent, Personal"
                placeholderTextColor={Colors.slate400}
                value={category}
                onChangeText={setCategory}
              />
              
              <ScrollView 
                horizontal 
                showsHorizontalScrollIndicator={false} 
                style={styles.categoryChips}
                contentContainerStyle={{ gap: Spacing.sm }}
              >
                {COMMON_CATEGORIES.map(cat => (
                  <TouchableOpacity
                    key={cat}
                    style={[
                      styles.chip,
                      category === cat && { backgroundColor: themeColor, borderColor: themeColor }
                    ]}
                    onPress={() => setCategory(cat)}
                  >
                    <Text style={[
                      styles.chipText,
                      category === cat && { color: Colors.white }
                    ]}>{cat}</Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>

            {error ? (
              <View style={styles.errorContainer}>
                <Ionicons name="alert-circle" size={20} color={Colors.error} />
                <Text style={styles.errorText}>{error}</Text>
              </View>
            ) : null}
          </View>
        </ScrollView>

        {/* Footer */}
        <View style={styles.footer}>
          <TouchableOpacity 
            style={[styles.button, { backgroundColor: themeColor }, isLoading && styles.buttonDisabled]} 
            onPress={handleSave}
            disabled={isLoading}
          >
            {isLoading ? (
              <ActivityIndicator color={Colors.white} />
            ) : (
              <Text style={styles.buttonText}>Save Entry</Text>
            )}
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.sm,
    backgroundColor: Colors.background,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  headerTitle: {
    ...Typography.titleSm,
    color: Colors.onSurface,
  },
  scrollContent: {
    padding: Spacing.md,
  },
  formContainer: {
    backgroundColor: Colors.white,
    padding: Spacing.lg,
    borderRadius: Radius.lg,
    ...Elevation.card,
  },
  amountContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.xl,
    borderBottomWidth: 2,
    borderBottomColor: Colors.slate100,
    paddingBottom: Spacing.sm,
  },
  currencySymbol: {
    ...Typography.displayLg,
    marginRight: 4,
  },
  amountInput: {
    ...Typography.displayLg,
    minWidth: 100,
    textAlign: 'center',
    padding: 0,
  },
  inputGroup: {
    marginBottom: Spacing.lg,
  },
  label: {
    ...Typography.labelCaps,
    color: Colors.onSurfaceVariant,
    marginBottom: Spacing.xs,
  },
  input: {
    ...ComponentTokens.input,
  },
  categoryChips: {
    marginTop: Spacing.sm,
  },
  chip: {
    paddingHorizontal: Spacing.md,
    paddingVertical: 6,
    borderRadius: Radius.full,
    borderWidth: 1,
    borderColor: Colors.slate100,
    backgroundColor: Colors.white,
  },
  chipText: {
    ...Typography.bodySm,
    color: Colors.onSurfaceVariant,
  },
  errorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.error + '10',
    padding: Spacing.md,
    borderRadius: Radius.md,
    marginTop: Spacing.sm,
    gap: Spacing.sm,
  },
  errorText: {
    ...Typography.bodySm,
    color: Colors.error,
    flex: 1,
  },
  footer: {
    padding: Spacing.md,
    backgroundColor: Colors.white,
    borderTopWidth: 1,
    borderTopColor: Colors.slate100,
  },
  button: {
    ...ComponentTokens.buttonPrimary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  buttonText: {
    ...Typography.bodyMd,
    fontWeight: '700',
    color: Colors.white,
  },
});
