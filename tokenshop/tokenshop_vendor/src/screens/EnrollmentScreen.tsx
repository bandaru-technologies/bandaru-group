import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text } from 'react-native';
import { LabeledTextField } from '../components/LabeledTextField';
import { PrimaryButton } from '../components/PrimaryButton';
import { vendorApi } from '../api/vendorApi';
import { ApiError } from '../api/client';
import { VendorResponse } from '../types/vendor';

interface EnrollmentScreenProps {
  token: string;
  onEnrolled: (vendor: VendorResponse) => void;
}

export function EnrollmentScreen({ token, onEnrolled }: EnrollmentScreenProps) {
  const [businessName, setBusinessName] = useState('');
  const [category, setCategory] = useState('');
  const [address, setAddress] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState<string | undefined>();

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (!businessName.trim()) nextErrors.businessName = 'Business name is required';
    if (!category.trim()) nextErrors.category = 'Category is required';
    if (!address.trim()) nextErrors.address = 'Location is required';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    setSubmitError(undefined);
    setLoading(true);
    try {
      const vendor = await vendorApi.enroll(token, {
        businessName: businessName.trim(),
        category: category.trim(),
        address: address.trim(),
      });
      onEnrolled(vendor);
    } catch (err) {
      setSubmitError(err instanceof ApiError ? err.message : 'Could not submit enrollment.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>Business Details</Text>
        <Text style={styles.subtitle}>
          Tell us about your business. An admin will review and approve it.
        </Text>

        <LabeledTextField
          label="Business Name"
          placeholder="e.g. Sunrise Cafe"
          value={businessName}
          onChangeText={setBusinessName}
          error={errors.businessName}
        />
        <LabeledTextField
          label="Category"
          placeholder="e.g. Restaurant, Salon, Clinic"
          value={category}
          onChangeText={setCategory}
          error={errors.category}
        />
        <LabeledTextField
          label="Location / Address"
          placeholder="Shop no, street, city"
          value={address}
          onChangeText={setAddress}
          multiline
          numberOfLines={3}
          error={errors.address}
        />

        {submitError ? <Text style={styles.errorBanner}>{submitError}</Text> : null}

        <PrimaryButton title="Submit for Approval" onPress={handleSubmit} loading={loading} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  content: {
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 40,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 28,
  },
  errorBanner: {
    color: '#dc2626',
    fontSize: 13,
    marginBottom: 12,
    textAlign: 'center',
  },
});
