// src/features/cashflow/screens/CashFlowScreen.tsx
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  ActivityIndicator,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, Radius, Typography, Elevation } from '@/constants/theme';
import { useCashFlow } from '../hooks/useCashFlow';
import { router } from 'expo-router';
import dayjs from 'dayjs';

export const CashFlowScreen: React.FC = () => {
  const { list, totalInflow, totalOutflow, netFlow, isLoading, refresh } = useCashFlow();

  const renderTransaction = ({ item }: { item: any }) => {
    const isOutflow = item.flowType === 'OUTFLOW';
    const dateStr = item.createdAt ? dayjs(item.createdAt).format('DD MMM YYYY, hh:mm A') : '';

    return (
      <View style={styles.transactionCard}>
        <View style={[styles.txIconContainer, { backgroundColor: isOutflow ? Colors.error + '10' : Colors.success + '10' }]}>
          <Ionicons 
            name={isOutflow ? "arrow-up-outline" : "arrow-down-outline"} 
            size={20} 
            color={isOutflow ? Colors.debit : Colors.credit} 
          />
        </View>
        <View style={styles.txLeft}>
          <Text style={styles.txDesc}>{item.description || item.category || 'Cash Entry'}</Text>
          <Text style={styles.txDate}>{dateStr}</Text>
        </View>
        <View style={styles.txRight}>
          <Text style={[
            styles.txAmount,
            { color: isOutflow ? Colors.debit : Colors.credit }
          ]}>
            {isOutflow ? '-' : '+'} ₹{item.amount.toLocaleString('en-IN')}
          </Text>
          <View style={[styles.flowBadge, { backgroundColor: isOutflow ? Colors.error + '10' : Colors.success + '10' }]}>
            <Text style={[styles.flowBadgeText, { color: isOutflow ? Colors.debit : Colors.credit }]}>
              {isOutflow ? 'OUT' : 'IN'}
            </Text>
          </View>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      {/* Premium Header */}
      <View style={styles.headerContainer}>
        <LinearGradient
          colors={[Colors.primary, '#4f46e5']}
          style={styles.headerGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <SafeAreaView style={styles.headerSafe}>
            <View style={styles.headerTop}>
              <Text style={styles.headerTitle}>Cashbook</Text>
              <TouchableOpacity onPress={refresh} style={styles.refreshButton}>
                <Ionicons name="refresh" size={20} color={Colors.white} />
              </TouchableOpacity>
            </View>

            {/* Premium Balance Card */}
            <View style={styles.balanceCard}>
              <View style={styles.netBalanceRow}>
                <Text style={styles.netBalanceLabel}>Net Balance</Text>
                <Text style={[
                  styles.netBalanceAmount, 
                  { color: netFlow < 0 ? Colors.debit : netFlow > 0 ? Colors.credit : Colors.onSurface }
                ]}>
                  ₹{Math.abs(netFlow).toLocaleString('en-IN')}
                </Text>
              </View>
              
              <View style={styles.statsRow}>
                <View style={styles.statItem}>
                  <View style={styles.statIconCircle}>
                    <Ionicons name="arrow-down" size={16} color={Colors.credit} />
                  </View>
                  <View>
                    <Text style={styles.statLabel}>Cash In</Text>
                    <Text style={[styles.statValue, { color: Colors.credit }]}>+₹{totalInflow.toLocaleString('en-IN')}</Text>
                  </View>
                </View>
                
                <View style={styles.statDivider} />
                
                <View style={styles.statItem}>
                  <View style={[styles.statIconCircle, { backgroundColor: Colors.error + '10' }]}>
                    <Ionicons name="arrow-up" size={16} color={Colors.debit} />
                  </View>
                  <View>
                    <Text style={styles.statLabel}>Cash Out</Text>
                    <Text style={[styles.statValue, { color: Colors.debit }]}>-₹{totalOutflow.toLocaleString('en-IN')}</Text>
                  </View>
                </View>
              </View>
            </View>
          </SafeAreaView>
        </LinearGradient>
      </View>

      {/* Transactions List */}
      <View style={styles.listContainer}>
        <View style={styles.listHeader}>
          <Text style={styles.listTitle}>Recent Transactions</Text>
          <TouchableOpacity>
            <Text style={styles.viewAllText}>Filters</Text>
          </TouchableOpacity>
        </View>

        {isLoading ? (
          <ActivityIndicator size="large" color={Colors.primary} style={{ marginTop: Spacing.xl }} />
        ) : (
          <FlatList
            data={list}
            keyExtractor={(item) => item.id?.toString() || Math.random().toString()}
            renderItem={renderTransaction}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
            onRefresh={refresh}
            refreshing={isLoading}
            ListEmptyComponent={
              <View style={styles.emptyContainer}>
                <Ionicons name="wallet-outline" size={48} color={Colors.slate400} />
                <Text style={styles.emptyText}>No cash flow entries</Text>
                <Text style={styles.emptySubText}>Add your first cash in/out entry</Text>
              </View>
            }
          />
        )}
      </View>

      {/* Modern Floating Action Buttons */}
      <View style={styles.fabContainer}>
        <TouchableOpacity 
          style={[styles.fabButton, { backgroundColor: Colors.credit }]}
          onPress={() => router.push({
            pathname: '/add-cashflow',
            params: { type: 'INFLOW' }
          })}
          activeOpacity={0.8}
        >
          <Ionicons name="add" size={20} color={Colors.white} />
          <Text style={styles.fabText}>Cash In</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.fabButton, { backgroundColor: Colors.debit }]}
          onPress={() => router.push({
            pathname: '/add-cashflow',
            params: { type: 'OUTFLOW' }
          })}
          activeOpacity={0.8}
        >
          <Ionicons name="remove" size={20} color={Colors.white} />
          <Text style={styles.fabText}>Cash Out</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  headerContainer: {
    backgroundColor: Colors.primary,
  },
  headerGradient: {
    paddingBottom: Spacing.xl * 2,
    borderBottomLeftRadius: Radius.xl,
    borderBottomRightRadius: Radius.xl,
  },
  headerSafe: {
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
  },
  headerTitle: { ...Typography.headlineMd, color: Colors.white, fontWeight: 'bold' },
  refreshButton: {
    padding: 8,
    borderRadius: Radius.md,
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  balanceCard: {
    backgroundColor: Colors.white,
    marginHorizontal: Spacing.lg,
    marginTop: Spacing.md,
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    ...Elevation.card,
  },
  netBalanceRow: {
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  netBalanceLabel: {
    ...Typography.bodySm,
    color: Colors.onSurfaceVariant,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 4,
  },
  netBalanceAmount: {
    ...Typography.headlineMd,
    fontSize: 32,
    fontWeight: 'bold',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: Colors.slate50,
    paddingTop: Spacing.md,
  },
  statItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  statIconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.success + '10',
    alignItems: 'center',
    justifyContent: 'center',
  },
  statLabel: {
    ...Typography.labelCaps,
    fontSize: 10,
    color: Colors.onSurfaceVariant,
  },
  statValue: {
    ...Typography.bodyMd,
    fontWeight: '700',
  },
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: Colors.slate100,
    marginHorizontal: Spacing.sm,
  },
  listContainer: {
    flex: 1,
    marginTop: -Spacing.xl,
    paddingHorizontal: Spacing.lg,
  },
  listHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
    zIndex: 20,
  },
  listTitle: {
    ...Typography.titleSm,
    color: Colors.onSurface,
    fontWeight: 'bold',
  },
  viewAllText: {
    ...Typography.bodySm,
    color: Colors.primary,
    fontWeight: '600',
  },
  listContent: {
    paddingBottom: 100,
  },
  transactionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    padding: Spacing.md,
    borderRadius: Radius.md,
    marginBottom: Spacing.sm,
    ...Elevation.card,
    borderWidth: 1,
    borderColor: Colors.slate100,
  },
  txIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  txLeft: {
    flex: 1,
  },
  txDesc: {
    ...Typography.bodyMd,
    fontWeight: '600',
    color: Colors.onSurface,
    marginBottom: 2,
  },
  txDate: {
    ...Typography.bodySm,
    color: Colors.onSurfaceVariant,
    fontSize: 11,
  },
  txRight: {
    alignItems: 'flex-end',
  },
  txAmount: {
    ...Typography.bodyMd,
    fontWeight: '700',
    marginBottom: 4,
  },
  flowBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  flowBadgeText: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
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
  fabContainer: {
    position: 'absolute',
    bottom: Spacing.lg,
    left: Spacing.lg,
    right: Spacing.lg,
    flexDirection: 'row',
    gap: Spacing.md,
  },
  fabButton: {
    flex: 1,
    height: 52,
    borderRadius: Radius.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    ...Elevation.card,
  },
  fabText: {
    color: Colors.white,
    fontWeight: 'bold',
    fontSize: 16,
  },
});
