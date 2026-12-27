// Firebase v10 Configuration for MediBridge Kottayam
// Replace placeholder values with your Firebase Web App credentials from:
// Firebase Console -> Project Settings -> Your apps -> Web app
export const FIREBASE_CONFIG = {
  apiKey: "AIzaSyCvYhTs8quzErRBwVIzdHPweFAQbzzLV-M",
  authDomain: "medibridge-kottayam.firebaseapp.com",
  projectId: "medibridge-kottayam",
  storageBucket: "medibridge-kottayam.firebasestorage.app",
  messagingSenderId: "122791867233",
  appId: "1:122791867233:web:ca55fb082e63f0f0960b20"
};

export function isFirebaseConfigured() {
  return Boolean(
    FIREBASE_CONFIG.apiKey &&
    FIREBASE_CONFIG.projectId &&
    !FIREBASE_CONFIG.apiKey.startsWith("YOUR_") &&
    !FIREBASE_CONFIG.projectId.startsWith("YOUR_")
  );
}
