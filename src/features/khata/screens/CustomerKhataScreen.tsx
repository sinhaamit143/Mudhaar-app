// src/features/khata/screens/CustomerKhataScreen.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, Radius, Typography, Elevation, ComponentTokens } from '@/constants/theme';
import { useKhata } from '../hooks/useKhata';
import { router, useLocalSearchParams } from 'expo-router';
import { downloadKhataPdf } from '../api';
import dayjs from 'dayjs';
import * as FileSystem from 'expo-file-system/legacy';
import * as Sharing from 'expo-sharing';

export const CustomerKhataScreen: React.FC = () => {
  const { id, name, phone } = useLocalSearchParams<{ id: string; name: string; phone: string }>();
  const customerId = parseInt(id || '0', 10);

  const { entries, totalCredit, totalDebit, balance, isLoading, refresh } = useKhata(customerId);
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownloadPdf = async () => {
    setIsDownloading(true);
    try {
      const blob = await downloadKhataPdf(customerId);
      
      const reader = new FileReader();
      reader.readAsDataURL(blob);
      reader.onloadend = async () => {
        const base64data = reader.result?.toString().split(',')[1];
        if (base64data) {
          const fileUri = `${FileSystem.documentDirectory}statement_${customerId}.pdf`;
          await FileSystem.writeAsStringAsync(fileUri, base64data, { encoding: FileSystem.EncodingType.Base64 });
          
          if (await Sharing.isAvailableAsync()) {
            await Sharing.shareAsync(fileUri);
          } else {
            alert('Sharing is not available on this device');
          }
        }
      };
    } catch (err) {
      alert('Failed to download PDF');
    } finally {
      setIsDownloading(false);
    }
  };

  const renderTransaction = ({ item }: { item: any }) => {
    const isDebit = item.transactionType === 'DEBIT'; // Given
    const dateStr = item.date ? dayjs(item.date).format('DD MMM YYYY, hh:mm A') : '';

    return (
      <View style={styles.transactionCard}>
        <View style={styles.txLeft}>
          <Text style={styles.txDate}>{dateStr}</Text>
          {item.description ? (
            <Text style={styles.txDesc}>{item.description}</Text>
          ) : null}
          {item.isPending && (
            <View style={[styles.statusChip, { backgroundColor: Colors.pending + '15' }]}>
              <Text style={[styles.statusChipText, { color: Colors.pending }]}>PENDING</Text>
            </View>
          )}
        </View>
        <View style={styles.txRight}>
          <Text style={[
            styles.txAmount,
            { color: isDebit ? Colors.debit : Colors.credit }
          ]}>
            {isDebit ? '₹' : '₹'} {item.amount.toLocaleString('en-IN')}
          </Text>
          <Text style={styles.txTypeLabel}>
            {isDebit ? 'You Gave' : 'You Got'}
          </Text>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />
      
      {/* Header Profile Section */}
      <View style={styles.headerProfile}>
        <View style={styles.headerTop}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color={Colors.white} />
          </TouchableOpacity>
          <TouchableOpacity onPress={handleDownloadPdf} disabled={isDownloading}>
            {isDownloading ? (
              <ActivityIndicator color={Colors.white} size="small" />
            ) : (
              <Ionicons name="document-text-outline" size={24} color={Colors.white} />
            )}
          </TouchableOpacity>
        </View>
        
        <View style={styles.customerInfo}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{name?.charAt(0).toUpperCase() || 'C'}</Text>
          </View>
          <View>
            <Text style={styles.customerName}>{name || 'Customer Name'}</Text>
            <Text style={styles.customerPhone}>{phone || 'No phone number'}</Text>
          </View>
        </View>
      </View>

      {/* Balance Summary */}
      <View style={styles.balanceCard}>
        <View style={styles.balanceRow}>
          <View style={styles.balanceItem}>
            <Text style={styles.balanceLabel}>You Gave</Text>
            <Text style={[styles.balanceAmount, { color: Colors.debit }]}>
              ₹{totalDebit.toLocaleString('en-IN')}
            </Text>
          </View>
          <View style={styles.balanceDivider} />
          <View style={styles.balanceItem}>
            <Text style={styles.balanceLabel}>You Got</Text>
            <Text style={[styles.balanceAmount, { color: Colors.credit }]}>
              ₹{totalCredit.toLocaleString('en-IN')}
            </Text>
          </View>
        </View>
        <View style={styles.netBalanceRow}>
          <Text style={styles.netBalanceLabel}>Net Balance</Text>
          <Text style={[
            styles.netBalanceAmount, 
            { color: balance < 0 ? Colors.debit : balance > 0 ? Colors.credit : Colors.onSurface }
          ]}>
            {balance < 0 ? `You will get ₹${Math.abs(balance).toLocaleString('en-IN')}` : balance > 0 ? `You will give ₹${balance.toLocaleString('en-IN')}` : 'Settled up'}
          </Text>
        </View>
      </View>

      {/* Transactions List */}
      <View style={styles.listContainer}>
        {isLoading ? (
          <ActivityIndicator size="large" color={Colors.primary} style={{ marginTop: Spacing.xl }} />
        ) : (
          <FlatList
            data={entries}
            keyExtractor={(item) => item.id?.toString() || Math.random().toString()}
            renderItem={renderTransaction}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
            onRefresh={refresh}
            refreshing={isLoading}
            ListEmptyComponent={
              <View style={styles.emptyContainer}>
                <Ionicons name="receipt-outline" size={48} color={Colors.slate400} />
                <Text style={styles.emptyText}>No transactions yet</Text>
                <Text style={styles.emptySubText}>Add your first entry below</Text>
              </View>
            }
          />
        )}
      </View>

      {/* Footer Actions */}
      <View style={styles.footerActions}>
        <TouchableOpacity 
          style={[styles.actionButton, { backgroundColor: Colors.debit }]}
          onPress={() => router.push({
            pathname: '/customers/[id]/add-entry',
            params: { id: customerId.toString(), type: 'DEBIT', name: name || '' }
          })}
        >
          <Text style={styles.actionButtonText}>YOU GAVE ₹</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.actionButton, { backgroundColor: Colors.credit }]}
          onPress={() => router.push({
            pathname: '/customers/[id]/add-entry',
            params: { id: customerId.toString(), type: 'CREDIT', name: name || '' }
          })}
        >
          <Text style={styles.actionButtonText}>YOU GOT ₹</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.primary, // The top safe area is primary colored
  },
  headerProfile: {
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.sm,
    paddingBottom: Spacing.xl * 2, // Extra bottom padding for overlap
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  backButton: {
    padding: 4,
    marginLeft: -4,
  },
  customerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: Radius.full,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  avatarText: {
    ...Typography.headlineMd,
    color: Colors.primary,
  },
  customerName: {
    ...Typography.titleSm,
    color: Colors.white,
  },
  customerPhone: {
    ...Typography.bodySm,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 2,
  },
  balanceCard: {
    backgroundColor: Colors.white,
    marginHorizontal: Spacing.md,
    marginTop: -40, // Pull up to overlap header
    borderRadius: Radius.lg,
    padding: Spacing.md,
    ...Elevation.card,
    zIndex: 10,
  },
  balanceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingBottom: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.slate100,
  },
  balanceItem: {
    flex: 1,
    alignItems: 'center',
  },
  balanceDivider: {
    width: 1,
    backgroundColor: Colors.slate100,
    marginHorizontal: Spacing.sm,
  },
  balanceLabel: {
    ...Typography.bodySm,
    color: Colors.onSurfaceVariant,
    marginBottom: 4,
  },
  balanceAmount: {
    ...Typography.numericLedger,
    fontSize: 20,
  },
  netBalanceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: Spacing.md,
  },
  netBalanceLabel: {
    ...Typography.bodyMd,
    color: Colors.onSurface,
  },
  netBalanceAmount: {
    ...Typography.titleSm,
  },
  listContainer: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  listContent: {
    padding: Spacing.md,
    paddingBottom: Spacing.xl * 2,
  },
  transactionCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: Colors.white,
    padding: Spacing.md,
    borderRadius: Radius.md,
    marginBottom: Spacing.sm,
    ...Elevation.card,
  },
  txLeft: {
    flex: 1,
    marginRight: Spacing.md,
  },
  txDate: {
    ...Typography.bodySm,
    color: Colors.onSurfaceVariant,
    fontSize: 12,
    marginBottom: 4,
  },
  txDesc: {
    ...Typography.bodyMd,
    color: Colors.onSurface,
    marginBottom: 4,
  },
  statusChip: {
    alignSelf: 'flex-start',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: Radius.sm,
    marginTop: 4,
  },
  statusChipText: {
    ...Typography.labelCaps,
    fontSize: 10,
  },
  txRight: {
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  txAmount: {
    ...Typography.numericLedger,
    fontSize: 16,
    marginBottom: 4,
  },
  txTypeLabel: {
    ...Typography.bodySm,
    color: Colors.onSurfaceVariant,
    fontSize: 12,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.xl * 2,
  },
  emptyText: {
    ...Typography.titleSm,
    color: Colors.onSurface,
    marginTop: Spacing.md,
  },
  emptySubText: {
    ...Typography.bodySm,
    color: Colors.onSurfaceVariant,
    marginTop: Spacing.xs,
  },
  footerActions: {
    flexDirection: 'row',
    padding: Spacing.md,
    backgroundColor: Colors.white,
    borderTopWidth: 1,
    borderTopColor: Colors.slate100,
    gap: Spacing.md,
  },
  actionButton: {
    flex: 1,
    height: 48,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    ...Elevation.card,
  },
  actionButtonText: {
    ...Typography.bodyMd,
    fontWeight: '700',
    color: Colors.white,
  },
});
