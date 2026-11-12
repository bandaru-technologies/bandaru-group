import React from 'react';
import { RefreshControl, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { PrimaryButton } from '../components/PrimaryButton';
import { VendorResponse } from '../types/vendor';

interface StatusScreenProps {
  vendor: VendorResponse;
  refreshing: boolean;
  onRefresh: () => void;
  onEditAndResubmit?: () => void;
  onLogout: () => void;
}

export function StatusScreen({ vendor, refreshing, onRefresh, onEditAndResubmit, onLogout }: StatusScreenProps) {
  const isRejected = vendor.status === 'REJECTED';

  return (
    <ScrollView
      contentContainerStyle={styles.content}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}>
      <TouchableOpacity onPress={onLogout} style={styles.logoutButton}>
        <Text style={styles.logoutText}>Log Out</Text>
      </TouchableOpacity>

      <View style={[styles.badge, isRejected ? styles.badgeRejected : styles.badgePending]}>
        <Text style={styles.badgeText}>{isRejected ? 'Rejected' : 'Pending Approval'}</Text>
      </View>

      <Text style={styles.title}>{vendor.businessName}</Text>
      <Text style={styles.meta}>{vendor.category}</Text>
      <Text style={styles.meta}>{vendor.address}</Text>

      {isRejected ? (
        <View style={styles.reasonBox}>
          <Text style={styles.reasonLabel}>Reason</Text>
          <Text style={styles.reasonText}>{vendor.rejectionReason ?? 'No reason provided'}</Text>
        </View>
      ) : (
        <Text style={styles.helperText}>
          Your business is under review. You'll be able to open slots and tokens for customers
          once an admin approves it. Pull down to refresh your status.
        </Text>
      )}

      {isRejected && onEditAndResubmit ? (
        <PrimaryButton title="Edit & Resubmit" onPress={onEditAndResubmit} style={styles.button} />
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
    padding: 24,
    paddingTop: 24,
    alignItems: 'center',
  },
  logoutButton: {
    alignSelf: 'flex-end',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#dc2626',
    marginBottom: 40,
  },
  logoutText: {
    color: '#dc2626',
    fontSize: 13,
    fontWeight: '600',
  },
  badge: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginBottom: 20,
  },
  badgePending: {
    backgroundColor: '#fef3c7',
  },
  badgeRejected: {
    backgroundColor: '#fee2e2',
  },
  badgeText: {
    fontWeight: '700',
    fontSize: 13,
    color: '#374151',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111827',
    textAlign: 'center',
  },
  meta: {
    fontSize: 15,
    color: '#6b7280',
    marginTop: 4,
    textAlign: 'center',
  },
  helperText: {
    fontSize: 14,
    color: '#6b7280',
    textAlign: 'center',
    marginTop: 24,
    lineHeight: 20,
  },
  reasonBox: {
    marginTop: 24,
    backgroundColor: '#fff1f2',
    borderRadius: 12,
    padding: 16,
    width: '100%',
  },
  reasonLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#b91c1c',
    marginBottom: 4,
    textTransform: 'uppercase',
  },
  reasonText: {
    fontSize: 14,
    color: '#7f1d1d',
  },
  button: {
    marginTop: 24,
    width: '100%',
  },
});
