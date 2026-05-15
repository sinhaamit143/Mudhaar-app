import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  ActivityIndicator,
  Platform,
} from 'react-native';
import { Colors, Spacing, Radius, Typography } from '@/constants/theme';
import { SummaryCard } from '../components/SummaryCard';
import { useDashboard } from '../hooks/useDashboard';
import { router } from 'expo-router';
import { useAuthStore } from '@/src/store/authStore';
import { LinearGradient } from 'expo-linear-gradient';
import { IconSymbol } from '@/components/ui/icon-symbol';

export const DashboardScreen: React.FC = () => {
  const { data, isLoading } = useDashboard();
  const { user } = useAuthStore();

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      {/* Premium Gradient Header */}
      <LinearGradient
        colors={[Colors.primary, '#1e3a8a']}
        style={styles.header}
      >
        <SafeAreaView>
          <View style={styles.headerContent}>
            <View>
              <Text style={styles.welcomeText}>Welcome back,</Text>
              <Text style={styles.userName}>{user?.fullName || 'Business Owner'}</Text>
            </View>
            <TouchableOpacity 
              style={styles.profileButton}
              onPress={() => router.push('/settings')}
            >
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>
                  {user?.fullName?.charAt(0) || user?.username?.charAt(0) || 'U'}
                </Text>
              </View>
            </TouchableOpacity>
          </View>

          {/* Main Balance Card */}
          <View style={styles.mainBalanceCard}>
            <View style={styles.balanceHeader}>
              <IconSymbol name="indianrupeesign" size={20} color="rgba(255,255,255,0.7)" />
              <Text style={styles.balanceLabel}>NET OUTSTANDING</Text>
            </View>
            <Text style={styles.balanceAmount}>
              ₹{(data?.stats.pending || 0).toLocaleString('en-IN')}
            </Text>
            <View style={styles.balanceFooter}>
              <View style={styles.footerItem}>
                <IconSymbol name="arrow.clockwise" size={12} color="rgba(255,255,255,0.5)" />
                <Text style={styles.footerText}>Updated just now</Text>
              </View>
            </View>
          </View>
        </SafeAreaView>
      </LinearGradient>

      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Statistics Grid */}
        <View style={styles.section}>
          <View style={styles.statsGrid}>
            <SummaryCard 
              label="TOTAL GIVEN" 
              amount={data?.stats.totalGiven || 0} 
              icon="arrow-up-outline" 
              color={Colors.debit} 
            />
            <SummaryCard 
              label="RETURNED" 
              amount={data?.stats.returned || 0} 
              icon="arrow-down-outline" 
              color={Colors.credit} 
            />
          </View>
        </View>

        {/* Business Tools */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Business Tools</Text>
          <View style={styles.actionsRow}>
            <TouchableOpacity style={styles.actionCard} onPress={() => router.push('/customers')}>
              <View style={[styles.actionIcon, { backgroundColor: '#eff6ff' }]}>
                <IconSymbol name="person.2.fill" size={22} color={Colors.primary} />
              </View>
              <Text style={styles.actionLabel}>Add Customer</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.actionCard}>
              <View style={[styles.actionIcon, { backgroundColor: '#f0fdf4' }]}>
                <IconSymbol name="indianrupeesign" size={22} color={Colors.credit} />
              </View>
              <Text style={styles.actionLabel}>New Entry</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionCard} onPress={() => router.push('/audit-reports')}>
              <View style={[styles.actionIcon, { backgroundColor: '#fefce8' }]}>
                <IconSymbol name="list.bullet.rectangle.fill" size={22} color="#ca8a04" />
              </View>
              <Text style={styles.actionLabel}>Audit Logs</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Recent Activity */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Activity</Text>
            <TouchableOpacity>
              <Text style={styles.viewAll}>View All</Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.activityList}>
            {data?.recentActivity.map((activity, index) => (
              <View 
                key={activity.id} 
                style={[
                  styles.activityItem,
                  index === data.recentActivity.length - 1 && { borderBottomWidth: 0 }
                ]}
              >
                <View style={[
                  styles.activityIcon, 
                  { backgroundColor: activity.type === 'GIVEN' ? '#fef2f2' : '#f0fdf4' }
                ]}>
                  <IconSymbol 
                    name={activity.type === 'GIVEN' ? 'arrow.up' : 'arrow.down'} 
                    size={16} 
                    color={activity.type === 'GIVEN' ? Colors.debit : Colors.credit} 
                  />
                </View>
                <View style={styles.activityInfo}>
                  <Text style={styles.activityName}>{activity.customerName}</Text>
                  <Text style={styles.activityDate}>{activity.date}</Text>
                </View>
                <Text style={[
                  styles.activityAmount, 
                  { color: activity.type === 'GIVEN' ? Colors.debit : Colors.credit }
                ]}>
                  {activity.type === 'GIVEN' ? '-' : '+'} ₹{activity.amount.toLocaleString('en-IN')}
                </Text>
              </View>
            ))}
          </View>
        </View>
        
        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8fafc',
  },
  header: {
    paddingBottom: 32,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: Platform.OS === 'ios' ? 20 : 40,
    marginBottom: 24,
  },
  welcomeText: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.7)',
    fontWeight: '500',
  },
  userName: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.white,
  },
  profileButton: {
    padding: 4,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  avatarText: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.white,
  },
  mainBalanceCard: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    marginHorizontal: 24,
    borderRadius: 24,
    padding: 24,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  balanceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  balanceLabel: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.7)',
    fontWeight: '700',
    letterSpacing: 1,
  },
  balanceAmount: {
    fontSize: 36,
    fontWeight: '800',
    color: Colors.white,
    marginBottom: 12,
  },
  balanceFooter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  footerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  footerText: {
    fontSize: 11,
    color: 'rgba(255,255,255,0.5)',
  },
  scrollView: {
    flex: 1,
    marginTop: -20,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 0,
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.onSurfaceVariant,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginLeft: 4,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 16,
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  actionCard: {
    flex: 1,
    backgroundColor: Colors.white,
    borderRadius: 20,
    padding: 16,
    alignItems: 'center',
    ...Platform.select({
      web: { boxShadow: '0 4px 12px rgba(0,0,0,0.05)' },
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 8 },
      android: { elevation: 2 }
    })
  },
  actionIcon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  actionLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1e293b',
    textAlign: 'center',
  },
  viewAll: {
    fontSize: 13,
    color: Colors.primary,
    fontWeight: '700',
  },
  activityList: {
    backgroundColor: Colors.white,
    borderRadius: 24,
    padding: 8,
    ...Platform.select({
      web: { boxShadow: '0 4px 12px rgba(0,0,0,0.05)' },
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 8 },
      android: { elevation: 2 }
    })
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  activityIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  activityInfo: {
    flex: 1,
  },
  activityName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1e293b',
  },
  activityDate: {
    fontSize: 12,
    color: Colors.onSurfaceVariant,
    marginTop: 2,
  },
  activityAmount: {
    fontSize: 16,
    fontWeight: '700',
  },
});
