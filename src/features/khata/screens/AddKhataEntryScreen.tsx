// src/features/khata/screens/AddKhataEntryScreen.tsx
import React, { useState, useEffect } from 'react';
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
  Modal,
  FlatList,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { Colors, Spacing, Radius, Typography, Elevation, ComponentTokens } from '@/constants/theme';
import { useKhata } from '../hooks/useKhata';
import { useProducts } from '../../products/hooks/useProducts';
import { Product } from '../../products/types';

export const AddKhataEntryScreen: React.FC = () => {
  const { id, type, name: customerName } = useLocalSearchParams<{ id: string; type: string; name: string }>();
  const customerId = parseInt(id || '0', 10);
  const isDebit = type === 'DEBIT'; // Gave
  const themeColor = isDebit ? Colors.debit : Colors.credit;

  const { addEntry } = useKhata(customerId);
  const { products, fetchProducts, isLoading: isLoadingProducts } = useProducts();
  
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState('1');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [isProductModalVisible, setIsProductModalVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isDebit) {
      fetchProducts();
    }
  }, [fetchProducts, isDebit]);

  const handleSave = async () => {
    setError('');
    
    if (isDebit && !selectedProduct) {
      setError('Please select a product');
      return;
    }

    const parsedPrice = parseFloat(price);
    const parsedQty = parseInt(quantity, 10);

    if (isNaN(parsedPrice) || parsedPrice <= 0) {
      setError('Please enter a valid price');
      return;
    }

    setIsLoading(true);
    try {
      if (isDebit) {
        // Save as a list of Khata objects as per API
        await addEntry([{
          customerId,
          productId: selectedProduct?.id || 0,
          productName: selectedProduct?.name || '',
          quantity: parsedQty,
          price: parsedPrice,
          purchasedDate: new Date().toISOString(),
        } as any]);
      } else {
        // For CREDIT (Payment), we might just send a generic entry or use a different endpoint 
        // Based on Swagger, Khata is product-based. We'll use a dummy product for payments if needed 
        // or refine this once the Payment API is clarified.
        await addEntry([{
          customerId,
          productId: 0,
          productName: 'Payment Received',
          quantity: 1,
          price: -parsedPrice, // Negative price for credit? Or separate CashFlow?
          purchasedDate: new Date().toISOString(),
        } as any]);
      }
      router.back();
    } catch (err: any) {
      setError(err?.message || 'Failed to save transaction');
    } finally {
      setIsLoading(false);
    }
  };

  const selectProduct = (product: Product) => {
    setSelectedProduct(product);
    setPrice(product.price.toString());
    setIsProductModalVisible(false);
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
            <Ionicons name="close" size={28} color={Colors.onSurface} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>
            {isDebit ? 'Items Given (Udhaar)' : 'Payment Received'}
          </Text>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <View style={styles.formContainer}>
            <Text style={styles.customerLabel}>To: <Text style={styles.customerName}>{customerName}</Text></Text>
            
            {isDebit ? (
              <>
                <Text style={styles.label}>Select Product</Text>
                <TouchableOpacity 
                  style={styles.productPicker}
                  onPress={() => setIsProductModalVisible(true)}
                >
                  <View style={styles.productPickerLeft}>
                    <Ionicons name="cube-outline" size={20} color={Colors.primary} />
                    <Text style={[styles.productPickerText, !selectedProduct && { color: Colors.slate400 }]}>
                      {selectedProduct ? selectedProduct.name : 'Choose an item from inventory'}
                    </Text>
                  </View>
                  <Ionicons name="chevron-down" size={20} color={Colors.slate400} />
                </TouchableOpacity>

                <View style={styles.row}>
                  <View style={[styles.inputGroup, { flex: 1 }]}>
                    <Text style={styles.label}>Quantity</Text>
                    <View style={styles.qtyContainer}>
                      <TouchableOpacity 
                        style={styles.qtyBtn} 
                        onPress={() => setQuantity(q => Math.max(1, parseInt(q || '0') - 1).toString())}
                      >
                        <Ionicons name="remove" size={20} color={Colors.onSurface} />
                      </TouchableOpacity>
                      <TextInput
                        style={styles.qtyInput}
                        keyboardType="number-pad"
                        value={quantity}
                        onChangeText={setQuantity}
                      />
                      <TouchableOpacity 
                        style={styles.qtyBtn}
                        onPress={() => setQuantity(q => (parseInt(q || '0') + 1).toString())}
                      >
                        <Ionicons name="add" size={20} color={Colors.onSurface} />
                      </TouchableOpacity>
                    </View>
                  </View>
                  <View style={[styles.inputGroup, { flex: 1, marginLeft: 16 }]}>
                    <Text style={styles.label}>Unit Price (₹)</Text>
                    <TextInput
                      style={styles.input}
                      keyboardType="decimal-pad"
                      value={price}
                      onChangeText={setPrice}
                      placeholder="0.00"
                    />
                  </View>
                </View>

                {selectedProduct && (
                  <View style={styles.totalRow}>
                    <Text style={styles.totalLabel}>Total Amount</Text>
                    <Text style={[styles.totalValue, { color: themeColor }]}>
                      ₹{(parseFloat(price || '0') * parseInt(quantity || '0')).toLocaleString()}
                    </Text>
                  </View>
                )}
              </>
            ) : (
              <View style={styles.amountContainer}>
                <Text style={[styles.currencySymbol, { color: themeColor }]}>₹</Text>
                <TextInput
                  style={[styles.amountInput, { color: themeColor }]}
                  placeholder="0"
                  keyboardType="decimal-pad"
                  value={price}
                  onChangeText={setPrice}
                  autoFocus
                />
                <Text style={styles.amountLabel}>Amount Received</Text>
              </View>
            )}

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Notes (Optional)</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="Bill number, special notes..."
                value={description}
                onChangeText={setDescription}
                multiline
                numberOfLines={2}
              />
            </View>

            {error ? (
              <View style={styles.errorContainer}>
                <Ionicons name="alert-circle" size={20} color={Colors.error} />
                <Text style={styles.errorText}>{error}</Text>
              </View>
            ) : null}
          </View>
        </ScrollView>

        <View style={styles.footer}>
          <TouchableOpacity 
            style={[styles.button, { backgroundColor: themeColor }, isLoading && styles.buttonDisabled]} 
            onPress={handleSave}
            disabled={isLoading}
          >
            {isLoading ? <ActivityIndicator color={Colors.white} /> : <Text style={styles.buttonText}>Save to Ledger</Text>}
          </TouchableOpacity>
        </View>

        {/* Product Selection Modal */}
        <Modal visible={isProductModalVisible} animationType="slide" transparent>
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Select Product</Text>
                <TouchableOpacity onPress={() => setIsProductModalVisible(false)}>
                  <Ionicons name="close" size={24} color={Colors.onSurface} />
                </TouchableOpacity>
              </View>
              {isLoadingProducts ? (
                <ActivityIndicator size="large" color={Colors.primary} />
              ) : (
                <FlatList
                  data={products}
                  keyExtractor={(item) => item.id?.toString() || ''}
                  renderItem={({ item }) => (
                    <TouchableOpacity style={styles.productItem} onPress={() => selectProduct(item)}>
                      <View>
                        <Text style={styles.productItemName}>{item.name}</Text>
                        <Text style={styles.productItemPrice}>Std. Price: ₹{item.price}</Text>
                      </View>
                      <Ionicons name="chevron-forward" size={20} color={Colors.slate300} />
                    </TouchableOpacity>
                  )}
                  ListEmptyComponent={
                    <View style={styles.emptyProducts}>
                      <Text style={styles.emptyProductsText}>No products in inventory.</Text>
                      <TouchableOpacity onPress={() => { setIsProductModalVisible(false); router.push('/settings/products'); }}>
                        <Text style={styles.linkText}>Add Products first</Text>
                      </TouchableOpacity>
                    </View>
                  }
                />
              )}
            </View>
          </View>
        </Modal>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Colors.background },
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingTop: 16, paddingBottom: 8 },
  backButton: { width: 40, height: 40, justifyContent: 'center' },
  headerTitle: { ...Typography.titleSm, color: Colors.onSurface },
  scrollContent: { padding: 16 },
  formContainer: { backgroundColor: Colors.white, padding: 20, borderRadius: 16, ...Elevation.card },
  customerLabel: { ...Typography.bodyMd, color: Colors.onSurfaceVariant, textAlign: 'center', marginBottom: 24 },
  customerName: { fontWeight: '700', color: Colors.onSurface },
  label: { ...Typography.labelCaps, color: Colors.onSurfaceVariant, marginBottom: 8 },
  productPicker: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.surfaceContainerLow,
    borderWidth: 1,
    borderColor: Colors.outlineVariant,
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
  },
  productPickerLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  productPickerText: { ...Typography.bodyMd, color: Colors.onSurface },
  row: { flexDirection: 'row', marginBottom: 20 },
  inputGroup: { gap: 8 },
  qtyContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surfaceContainerLow,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.outlineVariant,
    height: 48,
  },
  qtyBtn: { width: 40, alignItems: 'center', justifyContent: 'center' },
  qtyInput: { flex: 1, textAlign: 'center', ...Typography.bodyMd, fontWeight: '700' },
  input: { ...ComponentTokens.input, height: 48 },
  textArea: { height: 60, paddingTop: 12 },
  totalRow: {
    backgroundColor: Colors.surfaceContainerLowest,
    padding: 16,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: Colors.outlineVariant,
  },
  totalLabel: { ...Typography.bodyMd, color: Colors.onSurfaceVariant },
  totalValue: { ...Typography.titleSm, fontSize: 20 },
  amountContainer: { alignItems: 'center', marginBottom: 32 },
  currencySymbol: { fontSize: 40, fontWeight: '700' },
  amountInput: { fontSize: 48, fontWeight: '700', textAlign: 'center', width: '100%' },
  amountLabel: { ...Typography.bodySm, color: Colors.slate400, marginTop: 4 },
  errorContainer: { flexDirection: 'row', alignItems: 'center', gap: 8, padding: 12, backgroundColor: Colors.error + '10', borderRadius: 8 },
  errorText: { color: Colors.error, fontSize: 13 },
  footer: { padding: 16, borderTopWidth: 1, borderTopColor: Colors.slate100 },
  button: { height: 52, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  buttonText: { color: Colors.white, fontSize: 16, fontWeight: '700' },
  buttonDisabled: { opacity: 0.6 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modalContent: { backgroundColor: Colors.white, borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 24, maxHeight: '80%' },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  modalTitle: { fontSize: 18, fontWeight: '700' },
  productItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: Colors.slate100 },
  productItemName: { fontSize: 16, fontWeight: '600' },
  productItemPrice: { fontSize: 12, color: Colors.slate400 },
  emptyProducts: { alignItems: 'center', padding: 40 },
  emptyProductsText: { color: Colors.slate400, marginBottom: 8 },
  linkText: { color: Colors.primary, fontWeight: '700' },
});
