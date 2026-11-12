/**
 * tokenshop_vendor
 * Vendor onboarding flow: mobile OTP login -> business enrollment ->
 * pending admin approval -> (once approved) dashboard to open slots/tokens.
 *
 * @format
 */

import React, { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, StatusBar, StyleSheet, View, useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { MobileLoginScreen } from './src/screens/MobileLoginScreen';
import { OtpVerificationScreen } from './src/screens/OtpVerificationScreen';
import { EnrollmentScreen } from './src/screens/EnrollmentScreen';
import { StatusScreen } from './src/screens/StatusScreen';
import { DashboardScreen } from './src/screens/DashboardScreen';
import { vendorApi } from './src/api/vendorApi';
import { VendorResponse } from './src/types/vendor';
import { loadSession, saveSession, clearSession } from './src/utils/sessionStorage';

type Step =
  | { name: 'bootstrapping' }
  | { name: 'mobile-login' }
  | { name: 'otp-verification'; mobileNumber: string; devOtp?: string | null }
  | { name: 'loading' }
  | { name: 'enrollment'; token: string }
  | { name: 'status'; token: string; vendor: VendorResponse }
  | { name: 'dashboard'; token: string; vendor: VendorResponse };

function App() {
  const isDarkMode = useColorScheme() === 'dark';
  const [step, setStep] = useState<Step>({ name: 'bootstrapping' });
  const [refreshingStatus, setRefreshingStatus] = useState(false);

  const routeVendor = useCallback((token: string, vendor: VendorResponse) => {
    saveSession({ token, vendorId: vendor.id });
    if (vendor.status === 'APPROVED') {
      setStep({ name: 'dashboard', token, vendor });
    } else {
      setStep({ name: 'status', token, vendor });
    }
  }, []);

  useEffect(() => {
    // On mount, try to restore a previously saved session (web localStorage)
    // so refreshing the page doesn't log the vendor out.
    const saved = loadSession();
    if (!saved) {
      setStep({ name: 'mobile-login' });
      return;
    }
    (async () => {
      try {
        const vendor = await vendorApi.me(saved.token);
        routeVendor(saved.token, vendor);
      } catch {
        clearSession();
        setStep({ name: 'mobile-login' });
      }
    })();
  }, [routeVendor]);


  const handleVerified = useCallback(
    async (auth: { token: string; enrollmentRequired: boolean }) => {
      if (auth.enrollmentRequired) {
        setStep({ name: 'enrollment', token: auth.token });
        return;
      }
      setStep({ name: 'loading' });
      const vendor = await vendorApi.me(auth.token);
      routeVendor(auth.token, vendor);
    },
    [routeVendor],
  );

  const refreshStatus = useCallback(async () => {
    if (step.name !== 'status') return;
    setRefreshingStatus(true);
    try {
      const vendor = await vendorApi.me(step.token);
      routeVendor(step.token, vendor);
    } finally {
      setRefreshingStatus(false);
    }
  }, [step, routeVendor]);

  useEffect(() => {
    // Auto refresh a pending vendor's status every 15s so they see the
    // approval/rejection without manually pulling to refresh.
    if (step.name !== 'status' || step.vendor.status !== 'PENDING') return;
    const interval = setInterval(refreshStatus, 15000);
    return () => clearInterval(interval);
  }, [step, refreshStatus]);

  const handleLogout = useCallback(() => {
    clearSession();
    setStep({ name: 'mobile-login' });
  }, []);

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <View style={styles.container}>
        {step.name === 'mobile-login' && (
          <MobileLoginScreen
            onOtpSent={(mobileNumber, devOtp) =>
              setStep({ name: 'otp-verification', mobileNumber, devOtp })
            }
          />
        )}

        {step.name === 'otp-verification' && (
          <OtpVerificationScreen
            mobileNumber={step.mobileNumber}
            devOtp={step.devOtp}
            onVerified={handleVerified}
            onChangeNumber={() => setStep({ name: 'mobile-login' })}
          />
        )}

        {(step.name === 'loading' || step.name === 'bootstrapping') && (
          <View style={styles.centered}>
            <ActivityIndicator size="large" color="#2563eb" />
          </View>
        )}

        {step.name === 'enrollment' && (
          <EnrollmentScreen
            token={step.token}
            onEnrolled={vendor => routeVendor(step.token, vendor)}
          />
        )}

        {step.name === 'status' && (
          <StatusScreen
            vendor={step.vendor}
            refreshing={refreshingStatus}
            onRefresh={refreshStatus}
            onEditAndResubmit={
              step.vendor.status === 'REJECTED'
                ? () => setStep({ name: 'enrollment', token: step.token })
                : undefined
            }
            onLogout={handleLogout}
          />
        )}

        {step.name === 'dashboard' && (
          <DashboardScreen token={step.token} vendor={step.vendor} onLogout={handleLogout} />
        )}
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default App;
