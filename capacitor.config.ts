import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.eaznexora.dashboard',
  appName: 'Eaz Nexora',
  webDir: 'public', 
  bundledWebRuntime: false,
  server: {
    // Because NextAuth and Mongoose Server Components require a live Node.js Runtime,
    // Capacitor must wrap the live production URL rather than attempting a static (export) build.
    url: 'https://dashboard.eaznexora.com', 
    cleartext: true
  }
};

export default config;
