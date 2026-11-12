import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { LabeledTextField } from '../components/LabeledTextField';
import { PrimaryButton } from '../components/PrimaryButton';
import { vendorApi } from '../api/vendorApi';
import { ApiError } from '../api/client';

interface MobileLoginScreenProps {
  onOtpSent: (mobileNumber: string, devOtp?: string | null) => void;
}

const MOBILE_REGEX = /^[6-9]\d{9}$/;

export function MobileLoginScreen({ onOtpSent }: MobileLoginScreenProps) {
  const [mobileNumber, setMobileNumber] = useState('');
  const [error, setError] = useState<string | undefined>();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!MOBILE_REGEX.test(mobileNumber)) {
      setError('Enter a valid 10-digit mobile number');
      return;
    }
    setError(undefined);
    setLoading(true);
    try {
      const response = await vendorApi.requestOtp(mobileNumber);
      onOtpSent(mobileNumber, response.otp);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={styles.content}>
        <Text style={styles.title}>Vendor Login</Text>
        <Text style={styles.subtitle}>Enter your mobile number to get started</Text>

        <LabeledTextField
          label="Mobile Number"
          placeholder="9876543210"
          keyboardType="number-pad"
          maxLength={10}
          value={mobileNumber}
          onChangeText={text => setMobileNumber(text.replace(/[^0-9]/g, ''))}
          error={error}
        />

        <PrimaryButton title="Send OTP" onPress={handleSubmit} loading={loading} />
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    color: '#6b7280',
    marginBottom: 32,
  },
});
