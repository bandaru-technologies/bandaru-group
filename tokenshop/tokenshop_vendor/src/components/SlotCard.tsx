import React from 'react';
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SlotResponse, SlotTokenResponse } from '../types/vendor';
import { formatTimeLabel } from '../utils/time';

interface SlotCardProps {
  slot: SlotResponse;
  onClose?: () => void;
  nowServingToken?: SlotTokenResponse;
  onCallNext?: () => void;
  callingNext?: boolean;
}

export function SlotCard({ slot, onClose, nowServingToken, onCallNext, callingNext }: SlotCardProps) {
  const isActive = slot.status === 'ACTIVE';

  return (
    <View style={styles.card}>
      <View style={styles.rowBetween}>
        <Text style={styles.date}>{slot.slotDate}</Text>
        <View style={[styles.statusPill, isActive ? styles.statusActive : styles.statusClosed]}>
          <Text style={styles.statusText}>{slot.status}</Text>
        </View>
      </View>

      <Text style={styles.timeRange}>
        {formatTimeLabel(slot.startTime)} - {formatTimeLabel(slot.endTime)}
      </Text>

      <View style={styles.rowBetween}>
        <Text style={styles.meta}>
          {slot.bookedTokens}/{slot.totalTokens} tokens booked
        </Text>
        <Text style={styles.meta}>Every {slot.tokenIntervalMinutes} min</Text>
      </View>

      {isActive ? (
        <View style={styles.nowServingRow}>
          <Text style={styles.nowServingText}>
            {nowServingToken
              ? `Now serving: #${nowServingToken.tokenNumber}`
              : 'Now serving: —'}
          </Text>
        </View>
      ) : null}

      <View style={styles.actionsRow}>
        {isActive && onCallNext ? (
          <TouchableOpacity
            style={[styles.callNextButton, callingNext && styles.buttonDisabled]}
            onPress={onCallNext}
            disabled={callingNext}>
            {callingNext ? (
              <ActivityIndicator color="#ffffff" size="small" />
            ) : (
              <Text style={styles.callNextButtonText}>Call Next Token</Text>
            )}
          </TouchableOpacity>
        ) : null}

        {isActive && onClose ? (
          <TouchableOpacity style={styles.closeButton} onPress={onClose}>
            <Text style={styles.closeButtonText}>Close Slot</Text>
          </TouchableOpacity>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  date: {
    fontSize: 15,
    fontWeight: '700',
    color: '#111827',
  },
  timeRange: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2563eb',
    marginVertical: 8,
  },
  meta: {
    fontSize: 12,
    color: '#6b7280',
  },
  statusPill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusActive: {
    backgroundColor: '#dcfce7',
  },
  statusClosed: {
    backgroundColor: '#f3f4f6',
  },
  statusText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#374151',
  },
  closeButton: {
    marginTop: 12,
    alignSelf: 'flex-start',
  },
  closeButtonText: {
    color: '#dc2626',
    fontSize: 13,
    fontWeight: '600',
  },
  nowServingRow: {
    marginTop: 12,
    backgroundColor: '#eff6ff',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  nowServingText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1d4ed8',
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    gap: 16,
  },
  callNextButton: {
    backgroundColor: '#2563eb',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  callNextButtonText: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: '700',
  },
});
