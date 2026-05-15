import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  SafeAreaView,
  Platform,
} from 'react-native';
import { Colors, Spacing, Radius, Typography, Elevation } from '@/constants/theme';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { router } from 'expo-router';
import apiClient from '@/src/api/client';
import { ENDPOINTS } from '@/src/api/constants';
import { LinearGradient } from 'expo-linear-gradient';
import dayjs from 'dayjs';

interface AuditLog {
  id: number;
  action: string;
  tableName: string;
  dateTime: string;
  keyValues: string;
  oldValues: string;
  newValues: string;
}

export default function AuditLogsScreen() {
  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchLogs = async () => {
    setIsLoading(true);
    try {
      const response = await apiClient.get(ENDPOINTS.AUDIT_REPORT);
      setLogs(response.data || []);
    } catch (error) {
      console.error('Failed to fetch audit logs', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  const getActionColor = (action: string) => {
    const normalizedAction = (action || '').toLowerCase();
    switch (normalizedAction) {
      case 'create': return '#10b981'; // Success Green
      case 'update': return Colors.primary;
      case 'delete': return Colors.error;
      default: return Colors.onSurfaceVariant;
    }
  };

  const renderLogItem = ({ item }: { item: AuditLog }) => {
    const actionColor = getActionColor(item.action);
    
    return (
      <View style={styles.logCard}>
        <View style={styles.logHeader}>
          <View style={[styles.actionBadge, { backgroundColor: `${actionColor}15` }]}>
            <Text style={[styles.actionText, { color: actionColor }]}>
              {(item.action || 'Action').toUpperCase()}
            </Text>
          </View>
          <Text style={styles.logDate}>{dayjs(item.dateTime).format('DD MMM YYYY, hh:mm A')}</Text>
        </View>
        
        <View style={styles.entityRow}>
          <IconSymbol name="table" size={14} color={Colors.outline} />
          <Text style={styles.tableName}>{item.tableName}</Text>
        </View>

        {item.newValues ? (
          <View style={styles.dataPreview}>
            <Text style={styles.dataLabel}>New Values:</Text>
            <Text style={styles.valueText} numberOfLines={3}>
              {item.newValues}
            </Text>
          </View>
        ) : null}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* Premium Header */}
      <LinearGradient
        colors={[Colors.primary, '#1e3a8a']}
        style={styles.header}
      >
        <SafeAreaView>
          <View style={styles.headerContent}>
            <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
              <IconSymbol name="chevron.left" size={24} color={Colors.white} />
            </TouchableOpacity>
            <View style={styles.headerTitleContainer}>
              <Text style={styles.headerTitle}>Audit History</Text>
              <Text style={styles.headerSubTitle}>System activity & logs</Text>
            </View>
            <TouchableOpacity onPress={fetchLogs} style={styles.refreshButton}>
              {isLoading ? (
                <ActivityIndicator size="small" color={Colors.white} />
              ) : (
                <IconSymbol name="arrow.clockwise" size={20} color={Colors.white} />
              )}
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </LinearGradient>

      {isLoading && logs.length === 0 ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={Colors.primary} />
          <Text style={styles.loadingText}>Fetching latest logs...</Text>
        </View>
      ) : (
        <FlatList
          data={logs}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderLogItem}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.empty}>
              <View style={styles.emptyIconContainer}>
                <IconSymbol name="list.bullet.rectangle" size={48} color={Colors.outlineVariant} />
              </View>
              <Text style={styles.emptyTitle}>No Activity Found</Text>
              <Text style={styles.emptyText}>System logs will appear here as users interact with the platform.</Text>
            </View>
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  header: {
    paddingBottom: 24,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'android' ? 40 : 10,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitleContainer: {
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.white,
    letterSpacing: 0.5,
  },
  headerSubTitle: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.6)',
    fontWeight: '500',
  },
  refreshButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 12,
    color: Colors.onSurfaceVariant,
    fontSize: 14,
    fontWeight: '500',
  },
  listContent: {
    padding: 20,
    paddingBottom: 40,
  },
  logCard: {
    backgroundColor: Colors.white,
    padding: 16,
    borderRadius: 20,
    marginBottom: 16,
    ...Elevation.card,
    borderWidth: 1,
    borderColor: '#f1f5f9',
  },
  logHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  actionBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  actionText: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  logDate: {
    fontSize: 12,
    color: Colors.onSurfaceVariant,
    fontWeight: '500',
  },
  entityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 6,
  },
  tableName: {
    fontSize: 15,
    color: '#334155',
    fontWeight: '700',
  },
  dataPreview: {
    backgroundColor: '#f8fafc',
    padding: 12,
    borderRadius: 12,
    marginTop: 4,
  },
  dataLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.outline,
    marginBottom: 4,
    textTransform: 'uppercase',
  },
  valueText: {
    fontSize: 13,
    color: '#475569',
    lineHeight: 18,
    fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
  },
  empty: {
    alignItems: 'center',
    marginTop: 80,
    paddingHorizontal: 40,
  },
  emptyIconContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#f1f5f9',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1e293b',
    marginBottom: 8,
  },
  emptyText: {
    textAlign: 'center',
    color: Colors.onSurfaceVariant,
    lineHeight: 20,
  },
});
