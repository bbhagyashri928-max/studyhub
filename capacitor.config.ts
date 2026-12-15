import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.codeviva.studyapp',
  appName: 'CodeViva',
  webDir: 'dist',
  server: {
    url: 'https://studyhub-woad-ten.vercel.app',
    cleartext: false,
    androidScheme: 'https',
    errorPath: 'offline.html',
  },
};

export default config;
