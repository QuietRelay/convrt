import { ComponentType, useEffect, useState } from 'react';
import { Platform, View } from 'react-native';

import { getBannerAdUnitId } from '@/lib/ads/config';

export function BannerAdSlot() {
  const [failed, setFailed] = useState(false);
  const [Banner, setBanner] = useState<ComponentType<any> | null>(null);
  const [bannerSize, setBannerSize] = useState<string | null>(null);
  const [unitId, setUnitId] = useState<string | null>(null);

  useEffect(() => {
    if (Platform.OS === 'web') return;
    import('react-native-google-mobile-ads').then((mod) => {
      setBanner(() => mod.BannerAd);
      setBannerSize(mod.BannerAdSize.ANCHORED_ADAPTIVE_BANNER);
      setUnitId(getBannerAdUnitId(mod.TestIds.BANNER));
    });
  }, []);

  if (failed || Platform.OS === 'web' || !Banner || !bannerSize || !unitId) return null;

  return (
    <View style={{ alignItems: 'center' }}>
      <Banner unitId={unitId} size={bannerSize} onAdFailedToLoad={() => setFailed(true)} />
    </View>
  );
}
