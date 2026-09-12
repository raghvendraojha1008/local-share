import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.communityshare.app',
  appName: 'CommunityShare',
  webDir: 'dist'
  server: {
    androidScheme: "https",
  },
};

export default config;
