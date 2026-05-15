// src/features/dashboard/components/SummaryCard.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, Radius, Typography, Elevation, ComponentTokens } from '@/constants/theme';

interface SummaryCardProps {
  label: string;
  amount: number;
  icon: React.ComponentProps<typeof Ionicons>['name'];
  color: string;
}

export const SummaryCard: React.FC<SummaryCardProps> = ({ label, amount, icon, color }) => {
  return (
    <View style={[styles.card, { borderLeftColor: color }]}>
      <View style={styles.header}>
        <View style={[styles.iconContainer, { backgroundColor: color + '15' }]}>
          <Ionicons name={icon as any} size={20} color={color} />
        </View>
        <Text style={styles.label}>{label}</Text>
      </View>
      <Text style={styles.amount}>₹{amount.toLocaleString('en-IN')}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    ...ComponentTokens.card,
    flex: 1,
    minWidth: '45%',
    borderLeftWidth: 4,
    padding: Spacing.md,
    justifyContent: 'space-between',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  iconContainer: {
    width: 32,
    height: 32,
    borderRadius: Radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.sm,
  },
  label: {
    ...Typography.labelCaps,
    color: Colors.onSurfaceVariant,
    fontSize: 10,
  },
  amount: {
    ...Typography.numericLedger,
    fontSize: 20,
    color: Colors.onSurface,
  },
});
