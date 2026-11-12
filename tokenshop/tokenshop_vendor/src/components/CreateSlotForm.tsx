import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { LabeledTextField } from './LabeledTextField';
import { PrimaryButton } from './PrimaryButton';
import { isValidHHmm, isValidIsoDate, todayIsoDate } from '../utils/time';

export interface SlotFormValues {
  slotDate: string;
  startTime: string;
  endTime: string;
  tokenIntervalMinutes: string;
}

interface CreateSlotFormProps {
  onSubmit: (values: SlotFormValues) => void;
  loading: boolean;
  errorMessage?: string;
}

const PRESETS: { label: string; startTime: string; endTime: string }[] = [
  { label: '9 AM - 9 PM', startTime: '09:00', endTime: '21:00' },
  { label: '10 AM - 6 PM', startTime: '10:00', endTime: '18:00' },
  { label: '8 AM - 8 PM', startTime: '08:00', endTime: '20:00' },
];

export function CreateSlotForm({ onSubmit, loading, errorMessage }: CreateSlotFormProps) {
  const [slotDate, setSlotDate] = useState(todayIsoDate());
  const [startTime, setStartTime] = useState('09:00');
  const [endTime, setEndTime] = useState('21:00');
  const [tokenIntervalMinutes, setTokenIntervalMinutes] = useState('15');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const applyPreset = (preset: (typeof PRESETS)[number]) => {
    setStartTime(preset.startTime);
    setEndTime(preset.endTime);
  };

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (!isValidIsoDate(slotDate)) nextErrors.slotDate = 'Use YYYY-MM-DD format';
    if (!isValidHHmm(startTime)) nextErrors.startTime = 'Use HH:mm format (e.g. 09:00)';
    if (!isValidHHmm(endTime)) nextErrors.endTime = 'Use HH:mm format (e.g. 21:00)';
    if (isValidHHmm(startTime) && isValidHHmm(endTime) && endTime <= startTime) {
      nextErrors.endTime = 'End time must be after start time';
    }
    const interval = parseInt(tokenIntervalMinutes, 10);
    if (!interval || interval < 5) {
      nextErrors.tokenIntervalMinutes = 'Minimum 5 minutes';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    onSubmit({ slotDate, startTime, endTime, tokenIntervalMinutes });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Set Tokens for Customers</Text>

      <View style={styles.presetRow}>
        {PRESETS.map(preset => (
          <TouchableOpacity
            key={preset.label}
            style={styles.presetChip}
            onPress={() => applyPreset(preset)}>
            <Text style={styles.presetChipText}>{preset.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <LabeledTextField
        label="Date"
        placeholder="YYYY-MM-DD"
        value={slotDate}
        onChangeText={setSlotDate}
        error={errors.slotDate}
      />
      <View style={styles.timeRow}>
        <View style={styles.timeField}>
          <LabeledTextField
            label="Start Time"
            placeholder="09:00"
            value={startTime}
            onChangeText={setStartTime}
            error={errors.startTime}
          />
        </View>
        <View style={styles.timeField}>
          <LabeledTextField
            label="End Time"
            placeholder="21:00"
            value={endTime}
            onChangeText={setEndTime}
            error={errors.endTime}
          />
        </View>
      </View>
      <LabeledTextField
        label="Token Interval (minutes)"
        placeholder="15"
        keyboardType="number-pad"
        value={tokenIntervalMinutes}
        onChangeText={setTokenIntervalMinutes}
        error={errors.tokenIntervalMinutes}
      />

      {errorMessage ? <Text style={styles.errorBanner}>{errorMessage}</Text> : null}

      <PrimaryButton title="Open Slot & Generate Tokens" onPress={handleSubmit} loading={loading} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    padding: 16,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  heading: {
    fontSize: 17,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 12,
  },
  presetRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 8,
  },
  presetChip: {
    backgroundColor: '#eff6ff',
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginRight: 8,
    marginBottom: 8,
  },
  presetChipText: {
    color: '#2563eb',
    fontSize: 12,
    fontWeight: '600',
  },
  timeRow: {
    flexDirection: 'row',
    gap: 12,
  },
  timeField: {
    flex: 1,
  },
  errorBanner: {
    color: '#dc2626',
    fontSize: 13,
    marginBottom: 12,
    textAlign: 'center',
  },
});
