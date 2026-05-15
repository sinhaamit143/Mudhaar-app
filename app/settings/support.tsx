import React from 'react';
import { StyleSheet, View, Text, ScrollView, TouchableOpacity, TextInput, KeyboardAvoidingView, Platform } from 'react-native';
import { Colors } from '@/constants/theme';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { router } from 'expo-router';

export default function SupportScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <IconSymbol name="chevron.left" size={24} color={Colors.onBackground} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Support</Text>
        <View style={{ width: 24 }} />
      </View>

      <KeyboardAvoidingView 
        style={{ flex: 1 }} 
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView contentContainerStyle={styles.content}>
          <View style={styles.contactMethods}>
            <TouchableOpacity style={styles.contactCard}>
              <View style={[styles.iconContainer, { backgroundColor: `${Colors.primary}15` }]}>
                <IconSymbol name="envelope.fill" size={24} color={Colors.primary} />
              </View>
              <View style={styles.contactTextContainer}>
                <Text style={styles.contactTitle}>Email Us</Text>
                <Text style={styles.contactSubtitle}>support@mudhaar.app</Text>
              </View>
              <IconSymbol name="chevron.right" size={20} color={Colors.outlineVariant} />
            </TouchableOpacity>

            <TouchableOpacity style={styles.contactCard}>
              <View style={[styles.iconContainer, { backgroundColor: `${Colors.secondary}15` }]}>
                <IconSymbol name="phone.fill" size={24} color={Colors.secondary} />
              </View>
              <View style={styles.contactTextContainer}>
                <Text style={styles.contactTitle}>Call Us</Text>
                <Text style={styles.contactSubtitle}>+91 98765 43210</Text>
              </View>
              <IconSymbol name="chevron.right" size={20} color={Colors.outlineVariant} />
            </TouchableOpacity>
          </View>

          <Text style={styles.sectionTitle}>Send a Message</Text>
          <View style={styles.formContainer}>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Subject</Text>
              <TextInput 
                style={styles.input} 
                placeholder="How can we help you?" 
                placeholderTextColor={Colors.onSurfaceVariant}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Message</Text>
              <TextInput 
                style={[styles.input, styles.textArea]} 
                placeholder="Describe your issue in detail..." 
                placeholderTextColor={Colors.onSurfaceVariant}
                multiline
                numberOfLines={6}
                textAlignVertical="top"
              />
            </View>

            <TouchableOpacity style={styles.submitButton}>
              <Text style={styles.submitButtonText}>Send Message</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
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
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
    backgroundColor: Colors.surfaceContainerLowest,
    borderBottomWidth: 1,
    borderBottomColor: Colors.outlineVariant,
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontFamily: 'HankenGrotesk-Bold',
    fontSize: 20,
    color: Colors.onBackground,
  },
  content: {
    padding: 24,
  },
  contactMethods: {
    marginBottom: 32,
  },
  contactCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surfaceContainerLowest,
    padding: 16,
    borderRadius: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: Colors.outlineVariant,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  contactTextContainer: {
    flex: 1,
  },
  contactTitle: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 16,
    color: Colors.onBackground,
    marginBottom: 4,
  },
  contactSubtitle: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: Colors.onSurfaceVariant,
  },
  sectionTitle: {
    fontFamily: 'HankenGrotesk-Bold',
    fontSize: 20,
    color: Colors.onBackground,
    marginBottom: 16,
  },
  formContainer: {
    backgroundColor: Colors.surfaceContainerLowest,
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.outlineVariant,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 14,
    color: Colors.onBackground,
    marginBottom: 8,
  },
  input: {
    fontFamily: 'Inter-Regular',
    fontSize: 16,
    color: Colors.onBackground,
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: Colors.outlineVariant,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  textArea: {
    height: 120,
  },
  submitButton: {
    backgroundColor: Colors.primary,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 8,
  },
  submitButtonText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 16,
    color: '#FFFFFF',
  },
});
