import { Platform } from 'react-native';

/**
 * Backend base URL. Android emulator can't reach "localhost" (that's the
 * emulator itself), so it points at the special 10.0.2.2 alias instead.
 * iOS simulator and physical devices on the same network as your machine
 * can use your machine's LAN IP - update ANDROID/IOS values as needed.
 */
const LOCAL_HOST = Platform.select({
  android: 'http://10.0.2.2:8080',
  default: 'http://localhost:8080',
});

export const API_BASE_URL = LOCAL_HOST;
