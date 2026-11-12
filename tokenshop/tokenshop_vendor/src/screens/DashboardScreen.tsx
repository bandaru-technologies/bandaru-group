import React, { useCallback, useEffect, useState } from 'react';
import {
  Alert,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { CreateSlotForm, SlotFormValues } from '../components/CreateSlotForm';
import { SlotCard } from '../components/SlotCard';
import { vendorApi } from '../api/vendorApi';
import { ApiError } from '../api/client';
import { SlotResponse, SlotTokenResponse, VendorResponse } from '../types/vendor';
import { toBackendTime } from '../utils/time';
import { confirmAction } from '../utils/confirm';

interface DashboardScreenProps {
  token: string;
  vendor: VendorResponse;
  onLogout: () => void;
}

export function DashboardScreen({ token, vendor, onLogout }: DashboardScreenProps) {
  const [slots, setSlots] = useState<SlotResponse[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [creating, setCreating] = useState(false);
  const [formError, setFormError] = useState<string | undefined>();
  const [nowServing, setNowServing] = useState<Record<number, SlotTokenResponse | undefined>>({});
  const [callingNextSlotId, setCallingNextSlotId] = useState<number | undefined>();

  const loadTokensForSlots = useCallback(
    async (slotList: SlotResponse[]) => {
      const activeSlots = slotList.filter(s => s.status === 'ACTIVE');
      const results = await Promise.all(
        activeSlots.map(async slot => {
          try {
            const tokens = await vendorApi.listTokens(token, slot.id);
            const inService = tokens.find(t => t.status === 'IN_SERVICE');
            return [slot.id, inService] as const;
          } catch {
            return [slot.id, undefined] as const;
          }
        }),
      );
      setNowServing(Object.fromEntries(results));
    },
    [token],
  );

  const loadSlots = useCallback(async () => {
    try {
      const result = await vendorApi.listSlots(token);
      setSlots(result);
      await loadTokensForSlots(result);
    } catch (err) {
      Alert.alert('Error', err instanceof ApiError ? err.message : 'Could not load slots.');
    }
  }, [token, loadTokensForSlots]);

  useEffect(() => {
    setLoadingSlots(true);
    loadSlots().finally(() => setLoadingSlots(false));
  }, [loadSlots]);

  useEffect(() => {
    const interval = setInterval(() => {
      loadSlots();
    }, 10000);
    return () => clearInterval(interval);
  }, [loadSlots]);

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadSlots();
    setRefreshing(false);
  };

  const handleCreateSlot = async (values: SlotFormValues) => {
    setFormError(undefined);
    setCreating(true);
    try {
      await vendorApi.createSlot(token, {
        slotDate: values.slotDate,
        startTime: toBackendTime(values.startTime),
        endTime: toBackendTime(values.endTime),
        tokenIntervalMinutes: parseInt(values.tokenIntervalMinutes, 10),
      });
      await loadSlots();
    } catch (err) {
      setFormError(err instanceof ApiError ? err.message : 'Could not create slot.');
    } finally {
      setCreating(false);
    }
  };

  const handleCloseSlot = (slotId: number) => {
    confirmAction(
      'Close Slot',
      'Customers will no longer be able to book new tokens. Continue?',
      async () => {
        try {
          await vendorApi.closeSlot(token, slotId);
          await loadSlots();
        } catch (err) {
          Alert.alert('Error', err instanceof ApiError ? err.message : 'Could not close slot.');
        }
      },
    );
  };

  const handleCallNext = async (slotId: number) => {
    setCallingNextSlotId(slotId);
    try {
      const nextToken = await vendorApi.callNextToken(token, slotId);
      setNowServing(prev => ({ ...prev, [slotId]: nextToken }));
      await loadSlots();
    } catch (err) {
      Alert.alert('Error', err instanceof ApiError ? err.message : 'No more tokens to call.');
    } finally {
      setCallingNextSlotId(undefined);
    }
  };

  const handleLogout = () => {
    confirmAction('Log Out', 'Are you sure you want to log out?', onLogout);
  };

  return (
    <ScrollView
      contentContainerStyle={styles.content}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />}>
      <View style={styles.headerRow}>
        <View style={styles.headerText}>
          <Text style={styles.title}>{vendor.businessName}</Text>
          <Text style={styles.subtitle}>You're approved! Set up today's tokens for customers.</Text>
        </View>
        <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>
      </View>

      <CreateSlotForm onSubmit={handleCreateSlot} loading={creating} errorMessage={formError} />

      <Text style={styles.sectionHeading}>Your Slots</Text>
      {loadingSlots ? (
        <Text style={styles.emptyText}>Loading…</Text>
      ) : slots.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>No slots yet. Open one above to start taking tokens.</Text>
        </View>
      ) : (
        slots.map(slot => (
          <SlotCard
            key={slot.id}
            slot={slot}
            onClose={slot.status === 'ACTIVE' ? () => handleCloseSlot(slot.id) : undefined}
            nowServingToken={nowServing[slot.id]}
            onCallNext={slot.status === 'ACTIVE' ? () => handleCallNext(slot.id) : undefined}
            callingNext={callingNextSlotId === slot.id}
          />
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 24,
    paddingBottom: 48,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111827',
  },
  subtitle: {
    fontSize: 14,
    color: '#6b7280',
    marginTop: 4,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 24,
  },
  headerText: {
    flex: 1,
    marginRight: 12,
  },
  logoutButton: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#dc2626',
  },
  logoutText: {
    color: '#dc2626',
    fontSize: 13,
    fontWeight: '600',
  },
  sectionHeading: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 12,
  },
  emptyState: {
    paddingVertical: 24,
    alignItems: 'center',
  },
  emptyText: {
    color: '#9ca3af',
    fontSize: 14,
  },
});
