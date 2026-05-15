import React, { useState } from 'react';
import { StyleSheet, View, Text, ScrollView, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { Colors, Typography, Radius, Elevation } from '@/constants/theme';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { router } from 'expo-router';
import apiClient from '@/src/api/client';
import { useAuthStore } from '@/src/store/authStore';

export default function SubscriptionsScreen() {
  const { user } = useAuthStore();
  const [isLoading, setIsLoading] = useState(false);

  const plans = [
    { name: 'Starter', price: 0, description: 'Basic ledger for small shops', features: ['50 Customers', 'Basic Reports'] },
    { name: 'Professional', price: 499, description: 'Advanced tools for growing business', features: ['Unlimited Customers', 'PDF Statements', 'Cloud Backup'] },
    { name: 'Business', price: 999, description: 'Full power for large enterprises', features: ['Staff Management', 'Audit Logs', 'Priority Support', 'Custom Reports'] },
  ];

  const handleSubscribe = async (plan: any) => {
    if (plan.price === 0) {
      Alert.alert('Info', 'You are already on the free plan.');
      return;
    }

    Alert.alert(
      'Confirm Subscription',
      `Upgrade to ${plan.name} for ₹${plan.price}/month?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Pay Now', 
          onPress: () => processPayment(plan) 
        }
      ]
    );
  };

  const processPayment = async (plan: any) => {
    setIsLoading(true);
    try {
      // 1. Simulate Payment Gateway (Razorpay/Stripe)
      const mockPaymentId = 'PAY_' + Math.random().toString(36).substring(7).toUpperCase();
      
      // 2. Call API to confirm payment
      await apiClient.post('/api/v1/subscription/confirm-payment', {
        userId: user?.id || 0,
        amount: plan.price,
        paymentId: mockPaymentId,
        paymentStatus: 1, // Success
      });

      Alert.alert('Success', `Subscription activated! Payment ID: ${mockPaymentId}`);
    } catch (error: any) {
      Alert.alert('Payment Failed', error.response?.data?.message || 'Verification failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <IconSymbol name="chevron.left" size={24} color={Colors.onBackground} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Subscription Plans</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.subtitle}>Choose the plan that fits your business needs.</Text>
        
        {plans.map((plan, index) => (
          <View key={index} style={[styles.planCard, plan.price === 499 && styles.featuredCard]}>
            <View style={styles.planHeader}>
              <View>
                <Text style={[styles.planName, plan.price === 499 && { color: Colors.white }]}>{plan.name}</Text>
                <Text style={[styles.planPrice, plan.price === 499 && { color: 'rgba(255,255,255,0.8)' }]}>
                  {plan.price === 0 ? 'Free Forever' : `₹${plan.price}/month`}
                </Text>
              </View>
              {plan.price === 499 && (
                <View style={styles.bestBadge}>
                  <Text style={styles.bestText}>POPULAR</Text>
                </View>
              )}
            </View>

            <Text style={[styles.planDesc, plan.price === 499 && { color: 'rgba(255,255,255,0.7)' }]}>{plan.description}</Text>

            <View style={styles.features}>
              {plan.features.map((f, i) => (
                <View key={i} style={styles.featureItem}>
                  <IconSymbol name="checkmark.circle.fill" size={16} color={plan.price === 499 ? Colors.secondary : Colors.primary} />
                  <Text style={[styles.featureText, plan.price === 499 && { color: Colors.white }]}>{f}</Text>
                </View>
              ))}
            </View>

            <TouchableOpacity 
              style={[styles.subscribeBtn, plan.price === 499 ? styles.whiteBtn : styles.primaryBtn]}
              onPress={() => handleSubscribe(plan)}
              disabled={isLoading}
            >
              {isLoading ? (
                <ActivityIndicator color={plan.price === 499 ? Colors.primary : Colors.white} />
              ) : (
                <Text style={[styles.btnText, plan.price === 499 && { color: Colors.primary }]}>
                  {plan.price === 0 ? 'Current Plan' : 'Get Started'}
                </Text>
              )}
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingTop: 60, paddingBottom: 20, backgroundColor: Colors.surfaceContainerLowest },
  backButton: { padding: 4 },
  headerTitle: { ...Typography.titleSm, color: Colors.onBackground },
  content: { padding: 20 },
  subtitle: { ...Typography.bodyMd, color: Colors.onSurfaceVariant, marginBottom: 24, textAlign: 'center' },
  planCard: { backgroundColor: Colors.white, borderRadius: 16, padding: 24, marginBottom: 20, borderWidth: 1, borderColor: Colors.outlineVariant, ...Elevation.card },
  featuredCard: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  planHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  planName: { ...Typography.titleSm, fontSize: 20 },
  planPrice: { ...Typography.bodyMd, color: Colors.onSurfaceVariant, marginTop: 4 },
  bestBadge: { backgroundColor: Colors.secondary, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 },
  bestText: { fontSize: 10, fontWeight: '800', color: Colors.primary },
  planDesc: { ...Typography.bodySm, color: Colors.onSurfaceVariant, marginBottom: 20 },
  features: { marginBottom: 24, gap: 12 },
  featureItem: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  featureText: { ...Typography.bodySm, color: Colors.onSurface },
  subscribeBtn: { height: 48, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  primaryBtn: { backgroundColor: Colors.primary },
  whiteBtn: { backgroundColor: Colors.white },
  btnText: { fontWeight: '700', color: Colors.white },
});
