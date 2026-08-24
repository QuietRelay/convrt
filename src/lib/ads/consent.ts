import { Platform } from 'react-native';

export async function requestAdsConsent(): Promise<void> {
  if (Platform.OS === 'web') return;

  try {
    const { AdsConsent, AdsConsentStatus } = await import('react-native-google-mobile-ads');
    const { status } = await AdsConsent.requestInfoUpdate();

    if (status === AdsConsentStatus.REQUIRED) {
      await AdsConsent.showForm();
    }

    if (Platform.OS === 'ios') {
      const { requestTrackingPermissionsAsync } = await import('expo-tracking-transparency');
      await requestTrackingPermissionsAsync();
    }
  } catch {
    // Non-fatal: ads will fall back to non-personalized if consent can't be resolved.
  }
}
