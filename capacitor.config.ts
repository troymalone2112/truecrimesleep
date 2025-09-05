import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.englishmethod.truecrimeatbedtime',
  appName: 'True Crime at Bedtime',
  webDir: 'dist/public',
  server: {
    url: 'https://www.truecrimesleep.com',
    androidScheme: 'https',
    cleartext: false
  },
  ios: {
    scheme: 'True Crime at Bedtime',
    contentInset: 'automatic',
    backgroundColor: '#000000',
    scrollEnabled: true,
    // iOS-specific audio handling improvements for volume controls
    webContentsDebuggingEnabled: false,
    allowsLinkPreview: false,
    // Background audio configured in Info.plist
    // Audio context works properly in WKWebView through JavaScript audio fixes
  },
  android: {
    buildOptions: {
      keystorePath: undefined,
      keystoreAlias: undefined,
      keystorePassword: undefined,
      keystoreAliasPassword: undefined,
      releaseType: 'APK'
    }
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 2000,
      backgroundColor: '#000000',
      showSpinner: false
    },
    Keyboard: {
      resize: "body",
      style: "dark",
      resizeOnFullScreen: true
    }
  }
};

export default config;
