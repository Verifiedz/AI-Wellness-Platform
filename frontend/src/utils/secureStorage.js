import { Platform } from 'react-native';
import * as SecureStore from 'expo-secure-store';

/**
 * Drop-in replacement for the expo-secure-store functions we use.
 *
 * expo-secure-store has no web implementation (calling it in a browser throws
 * "setValueWithKeyAsync is not a function"), so on web we fall back to
 * localStorage. This is fine for local dev/demo on web; native builds keep
 * using the real encrypted keychain/keystore.
 */
const isWeb = Platform.OS === 'web';

const webStorage = () => (typeof window !== 'undefined' ? window.localStorage : null);

export async function getItemAsync(key) {
  if (isWeb) return webStorage()?.getItem(key) ?? null;
  return SecureStore.getItemAsync(key);
}

export async function setItemAsync(key, value) {
  if (isWeb) {
    webStorage()?.setItem(key, value);
    return;
  }
  return SecureStore.setItemAsync(key, value);
}

export async function deleteItemAsync(key) {
  if (isWeb) {
    webStorage()?.removeItem(key);
    return;
  }
  return SecureStore.deleteItemAsync(key);
}
