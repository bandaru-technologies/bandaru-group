import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { LabeledTextField } from '../components/LabeledTextField';
import { PrimaryButton } from '../components/PrimaryButton';
import { vendorApi } from '../api/vendorApi';
import { ApiError } from '../api/client';
import { VendorAuthResponse } from '../types/vendor';

interface OtpVerificationScreenProps {
  mobileNumber: string;
  devOtp?: string | null;
  onVerified: (auth: VendorAuthResponse) => void;
  onChangeNumber: () => void;
}

export function OtpVerificationScreen({
  mobileNumber,
  devOtp,
  onVerified,
  onChangeNumber,
}: OtpVerificationScreenProps) {
  const [otp, setOtp] = useState(devOtp ?? '');
  const [currentDevOtp, setCurrentDevOtp] = useState(devOtp);
  const [error, setError] = useState<string | undefined>();
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);

  const handleVerify = async () => {
    if (otp.length !== 6) {
      setError('Enter the 6-digit OTP');
      return;
    }
    setError(undefined);
    setLoading(true);
    try {
      const auth = await vendorApi.verifyOtp(mobileNumber, otp);
      onVerified(auth);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Verification failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setResending(true);
    setError(undefined);
    try {
      const response = await vendorApi.requestOtp(mobileNumber);
      setCurrentDevOtp(response.otp);
      if (response.otp) setOtp(response.otp);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Could not resend OTP.');
    } finally {
      setResending(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={styles.content}>
        <Text style={styles.title}>Verify OTP</Text>
        <Text style={styles.subtitle}>Code sent to +91 {mobileNumber}</Text>

        {currentDevOtp ? (
          <TouchableOpacity style={styles.devOtpBanner} onPress={() => setOtp(currentDevOtp)}>
            <Text style={styles.devOtpText}>
              Dev OTP: <Text style={styles.devOtpValue}>{currentDevOtp}</Text> (tap to fill)
            </Text>
          </TouchableOpacity>
        ) : null}

        <LabeledTextField
          label="OTP"
          placeholder="123456"
          keyboardType="number-pad"
          maxLength={6}
          value={otp}
          onChangeText={text => setOtp(text.replace(/[^0-9]/g, ''))}
          error={error}
        />

        <PrimaryButton title="Verify" onPress={handleVerify} loading={loading} />

        <View style={styles.linksRow}>
          <TouchableOpacity onPress={onChangeNumber}>
            <Text style={styles.link}>Change number</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={handleResend} disabled={resending}>
            <Text style={styles.link}>{resending ? 'Resending…' : 'Resend OTP'}</Text>
          </TouchableOpacity>
        </View>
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
  linksRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  link: {
    color: '#2563eb',
    fontSize: 14,
    fontWeight: '600',
  },
  devOtpBanner: {
    backgroundColor: '#ecfdf5',
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 14,
    marginBottom: 16,
  },
  devOtpText: {
    color: '#065f46',
    fontSize: 13,
  },
  devOtpValue: {
    fontWeight: '700',
    fontSize: 15,
    letterSpacing: 2,
  },
});
