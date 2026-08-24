import { Platform } from 'react-native';

// TODO: replace with real ad unit IDs from the AdMob console once the
// account exists, e.g. via app.json `extra` + expo-constants. Never commit
// real production ad unit IDs before then.
const PRODUCTION_BANNER_ID = {
  ios: 'ca-app-pub-REPLACE_ME/REPLACE_ME',
  android: 'ca-app-pub-REPLACE_ME/REPLACE_ME',
};

export function getBannerAdUnitId(testId: string): string {
  if (__DEV__) {
    return testId;
  }
  return Platform.OS === 'ios' ? PRODUCTION_BANNER_ID.ios : PRODUCTION_BANNER_ID.android;
}
