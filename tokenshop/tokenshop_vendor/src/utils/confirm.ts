import { Alert, Platform } from 'react-native';

/**
 * Cross-platform confirmation dialog. React Native's `Alert.alert` with
 * multiple buttons doesn't work on web (react-native-web falls back to a
 * plain `window.alert` that ignores button callbacks), so on web we use
 * `window.confirm` instead.
 */
export function confirmAction(title: string, message: string, onConfirm: () => void): void {
  if (Platform.OS === 'web') {
    const globalObj = globalThis as unknown as { window?: { confirm(message?: string): boolean } };
    const confirmed = globalObj.window?.confirm(`${title}\n\n${message}`) ?? false;
    if (confirmed) {
      onConfirm();
    }
    return;
  }

  Alert.alert(title, message, [
    { text: 'Cancel', style: 'cancel' },
    { text: 'Confirm', style: 'destructive', onPress: onConfirm },
  ]);
}
