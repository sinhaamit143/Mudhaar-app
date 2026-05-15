// src/features/customers/screens/CustomersScreen.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  ActivityIndicator,
  Alert,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, Radius, Typography, Elevation } from '@/constants/theme';
import { useCustomers } from '../hooks/useCustomers';
import { router } from 'expo-router';
import { Customer } from '../types';

export const CustomersScreen: React.FC = () => {
  const { list, isLoading, refresh, removeCustomer } = useCustomers();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCustomers = (list || []).filter((customer) => {
    if (!customer) return false;
    const firstName = customer.firstName || '';
    const lastName = customer.lastName || '';
    const mobileNumber = customer.mobileNumber || '';
    const query = (searchQuery || '').toLowerCase();
    
    const fullName = `${firstName} ${lastName}`.toLowerCase();
    return fullName.includes(query) || mobileNumber.includes(searchQuery);
  });

  const handleDelete = (customer: Customer) => {
    Alert.alert(
      'Delete Customer',
      `Are you sure you want to delete ${customer.firstName} ${customer.lastName}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete', 
          style: 'destructive', 
          onPress: async () => {
            try {
              await removeCustomer({ id: customer.id! });
            } catch (err: any) {
              Alert.alert('Error', err.message);
            }
          } 
        }
      ]
    );
  };

  const handleEdit = (customer: Customer) => {
    router.push({
      pathname: '/add-customer',
      params: { 
        id: String(customer.id),
        firstName: customer.firstName,
        lastName: customer.lastName,
        mobileNumber: customer.mobileNumber,
        gender: customer.gender,
        userType: customer.userType,
        isActive: String(customer.isActive)
      }
    });
  };

  const renderItem = ({ item }: { item: Customer }) => {
    const fullName = `${item.firstName} ${item.lastName}`;
    return (
      <View style={styles.cardContainer}>
        <TouchableOpacity 
          style={styles.customerCard}
          onPress={() => {
            router.push({
              pathname: '/customers/[id]',
              params: { id: String(item.id), name: fullName, phone: item.mobileNumber }
            });
          }}
        >
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{item.firstName.charAt(0).toUpperCase()}</Text>
          </View>
          <View style={styles.customerInfo}>
            <Text style={styles.customerName}>{fullName}</Text>
            <View style={styles.badgeRow}>
              <View style={[styles.typeBadge, { backgroundColor: item.userType === 'Premium' ? Colors.tertiary + '20' : Colors.slate100 }]}>
                <Text style={[styles.typeBadgeText, { color: item.userType === 'Premium' ? Colors.tertiary : Colors.onSurfaceVariant }]}>
                  {item.userType}
                </Text>
              </View>
              {!item.isActive && (
                <View style={[styles.typeBadge, { backgroundColor: Colors.error + '10' }]}>
                  <Text style={[styles.typeBadgeText, { color: Colors.error }]}>Inactive</Text>
                </View>
              )}
            </View>
          </View>
          <View style={styles.actionRow}>
            <TouchableOpacity onPress={() => handleEdit(item)} style={styles.actionButton}>
              <Ionicons name="pencil" size={18} color={Colors.primary} />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => handleDelete(item)} style={styles.actionButton}>
              <Ionicons name="trash" size={18} color={Colors.error} />
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      {/* Premium Header with Gradient */}
      <View style={styles.headerContainer}>
        <LinearGradient
          colors={[Colors.primary, '#4f46e5']}
          style={styles.headerGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <SafeAreaView style={styles.headerSafe}>
            <View style={styles.headerTop}>
              <View>
                <Text style={styles.headerTitle}>Customers</Text>
                <Text style={styles.headerSubtitle}>Manage your business contacts</Text>
              </View>
              <TouchableOpacity 
                style={styles.addButton}
                onPress={() => router.push('/add-customer')}
                activeOpacity={0.8}
              >
                <Ionicons name="add" size={26} color={Colors.primary} />
              </TouchableOpacity>
            </View>

            {/* Search Bar inside Header */}
            <View style={styles.searchContainer}>
              <Ionicons name="search" size={20} color={Colors.slate400} style={styles.searchIcon} />
              <TextInput
                style={styles.searchInput}
                placeholder="Search by name or mobile..."
                placeholderTextColor={Colors.slate400}
                value={searchQuery}
                onChangeText={setSearchQuery}
              />
              {searchQuery.length > 0 && (
                <TouchableOpacity onPress={() => setSearchQuery('')}>
                  <Ionicons name="close-circle" size={20} color={Colors.slate400} />
                </TouchableOpacity>
              )}
            </View>
          </SafeAreaView>
        </LinearGradient>
      </View>

      {isLoading && list.length === 0 ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={Colors.primary} />
        </View>
      ) : (
        <FlatList
          data={filteredCustomers}
          keyExtractor={(item) => item.id?.toString() || Math.random().toString()}
          renderItem={renderItem}
          contentContainerStyle={styles.listContent}
          onRefresh={refresh}
          refreshing={isLoading}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Ionicons name="people-outline" size={48} color={Colors.slate400} />
              <Text style={styles.emptyText}>No customers found</Text>
              <Text style={styles.emptySubText}>Add a new customer to start their ledger</Text>
            </View>
          }
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  headerContainer: {
    paddingBottom: Spacing.md,
    backgroundColor: Colors.primary,
  },
  headerGradient: {
    paddingBottom: Spacing.lg,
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
  headerSubtitle: { ...Typography.bodySm, color: 'rgba(255,255,255,0.8)', marginTop: -2 },
  addButton: {
    backgroundColor: Colors.white,
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
    ...Elevation.card,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    marginHorizontal: Spacing.lg,
    marginTop: Spacing.sm,
    paddingHorizontal: Spacing.md,
    height: 46,
    borderRadius: Radius.md,
    ...Elevation.card,
  },
  searchIcon: { marginRight: Spacing.sm },
  searchInput: { flex: 1, ...Typography.bodyMd, color: Colors.onSurface, height: '100%' },
  listContent: { paddingHorizontal: Spacing.lg, paddingTop: Spacing.md, paddingBottom: Spacing.xl },
  cardContainer: { marginBottom: Spacing.sm },
  customerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    padding: Spacing.md,
    borderRadius: Radius.lg,
    ...Elevation.card,
    borderWidth: 1,
    borderColor: Colors.slate100,
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: Radius.md,
    backgroundColor: Colors.primary + '10',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.primary + '20',
  },
  avatarText: { ...Typography.titleSm, color: Colors.primary, fontWeight: 'bold' },
  customerInfo: { flex: 1 },
  customerName: { ...Typography.bodyMd, fontWeight: '700', color: Colors.onSurface },
  badgeRow: { flexDirection: 'row', gap: 6, marginTop: 4 },
  typeBadge: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: Radius.sm },
  typeBadgeText: { ...Typography.bodySm, fontSize: 10, fontWeight: '700', textTransform: 'uppercase' },
  actionRow: { flexDirection: 'row', gap: 8 },
  actionButton: { 
    padding: 10, 
    borderRadius: Radius.md, 
    backgroundColor: Colors.slate50,
    borderWidth: 1,
    borderColor: Colors.slate100,
  },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyContainer: { alignItems: 'center', justifyContent: 'center', paddingVertical: 100 },
  emptyText: { ...Typography.titleSm, color: Colors.onSurface, marginTop: Spacing.md },
  emptySubText: { ...Typography.bodySm, color: Colors.onSurfaceVariant, marginTop: Spacing.xs, textAlign: 'center', paddingHorizontal: 40 },
});
