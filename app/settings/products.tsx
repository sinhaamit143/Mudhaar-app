import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  Modal,
  TextInput,
  Alert,
} from 'react-native';
import { Colors } from '@/constants/theme';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useProducts } from '@/src/features/products/hooks/useProducts';
import { Product } from '@/src/features/products/types';
import { router } from 'expo-router';

export default function ProductsScreen() {
  const { products, isLoading, fetchProducts, addProduct, deleteProduct } = useProducts();
  const [isAddModalVisible, setIsAddModalVisible] = useState(false);
  const [newProductName, setNewProductName] = useState('');
  const [newProductPrice, setNewProductPrice] = useState('');

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleAddProduct = async () => {
    if (!newProductName || !newProductPrice) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    try {
      await addProduct({
        name: newProductName,
        price: parseFloat(newProductPrice),
        isActive: true,
      });
      setIsAddModalVisible(false);
      setNewProductName('');
      setNewProductPrice('');
      Alert.alert('Success', 'Product added successfully');
    } catch (error: any) {
      Alert.alert('Error', error.message);
    }
  };

  const handleDeleteProduct = (product: Product) => {
    Alert.alert(
      'Delete Product',
      `Are you sure you want to delete ${product.name}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteProduct(product);
            } catch (error: any) {
              Alert.alert('Error', error.message);
            }
          },
        },
      ]
    );
  };

  const renderProductItem = ({ item }: { item: Product }) => (
    <View style={styles.productCard}>
      <View style={styles.productInfo}>
        <Text style={styles.productName}>{item.name}</Text>
        <Text style={styles.productPrice}>₹{item.price.toFixed(2)}</Text>
      </View>
      <TouchableOpacity
        onPress={() => handleDeleteProduct(item)}
        style={styles.deleteButton}
      >
        <IconSymbol name="trash.fill" size={20} color={Colors.error} />
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <IconSymbol name="chevron.left" size={24} color={Colors.onBackground} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Inventory & Products</Text>
        <TouchableOpacity
          onPress={() => setIsAddModalVisible(true)}
          style={styles.addButton}
        >
          <IconSymbol name="plus" size={24} color={Colors.onPrimary} />
        </TouchableOpacity>
      </View>

      {isLoading && products.length === 0 ? (
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color={Colors.primary} />
        </View>
      ) : (
        <FlatList
          data={products}
          keyExtractor={(item) => item.id?.toString() || Math.random().toString()}
          renderItem={renderProductItem}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <IconSymbol name="archivebox" size={64} color={Colors.outlineVariant} />
              <Text style={styles.emptyText}>No products found</Text>
              <Text style={styles.emptySubtext}>Add items to your catalog to use them in the ledger</Text>
            </View>
          }
        />
      )}

      {/* Add Product Modal */}
      <Modal
        visible={isAddModalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setIsAddModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Add New Product</Text>
              <TouchableOpacity onPress={() => setIsAddModalVisible(false)}>
                <IconSymbol name="xmark" size={24} color={Colors.onSurfaceVariant} />
              </TouchableOpacity>
            </View>

            <View style={styles.form}>
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Product Name</Text>
                <TextInput
                  style={styles.input}
                  placeholder="e.g. Premium Basmati Rice"
                  value={newProductName}
                  onChangeText={setNewProductName}
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.label}>Standard Price (₹)</Text>
                <TextInput
                  style={styles.input}
                  placeholder="0.00"
                  keyboardType="decimal-pad"
                  value={newProductPrice}
                  onChangeText={setProductPriceValue}
                />
              </View>

              <TouchableOpacity
                style={styles.saveButton}
                onPress={handleAddProduct}
                disabled={isLoading}
              >
                {isLoading ? (
                  <ActivityIndicator color={Colors.onPrimary} />
                ) : (
                  <Text style={styles.saveButtonText}>Create Product</Text>
                )}
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );

  function setProductPriceValue(text: string) {
    // Only allow numbers and decimal point
    const filtered = text.replace(/[^0-9.]/g, '');
    setNewProductPrice(filtered);
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 20,
    backgroundColor: Colors.surfaceContainerLowest,
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontFamily: 'HankenGrotesk-Bold',
    fontSize: 20,
    color: Colors.onBackground,
    flex: 1,
    textAlign: 'center',
  },
  addButton: {
    backgroundColor: Colors.primary,
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  listContent: {
    padding: 20,
  },
  productCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surfaceContainerLowest,
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.outlineVariant,
  },
  productInfo: {
    flex: 1,
  },
  productName: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 16,
    color: Colors.onBackground,
    marginBottom: 4,
  },
  productPrice: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: Colors.secondary,
  },
  deleteButton: {
    padding: 8,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 80,
  },
  emptyText: {
    fontFamily: 'HankenGrotesk-Bold',
    fontSize: 20,
    color: Colors.onSurfaceVariant,
    marginTop: 16,
  },
  emptySubtext: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: Colors.outline,
    textAlign: 'center',
    marginTop: 8,
    paddingHorizontal: 40,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: Colors.surfaceContainerLowest,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    minHeight: 400,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  modalTitle: {
    fontFamily: 'HankenGrotesk-Bold',
    fontSize: 20,
    color: Colors.onBackground,
  },
  form: {
    gap: 20,
  },
  inputGroup: {
    gap: 8,
  },
  label: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 14,
    color: Colors.onSurfaceVariant,
  },
  input: {
    backgroundColor: Colors.surfaceContainerLow,
    borderWidth: 1,
    borderColor: Colors.outlineVariant,
    borderRadius: 12,
    padding: 16,
    fontFamily: 'Inter-Regular',
    fontSize: 16,
    color: Colors.onBackground,
  },
  saveButton: {
    backgroundColor: Colors.primary,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginTop: 12,
  },
  saveButtonText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 16,
    color: Colors.onPrimary,
  },
});
