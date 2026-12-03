import {
  applicationDefault,
  cert,
  getApps,
  initializeApp,
} from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { getStorage } from 'firebase-admin/storage';

// Initialize Firebase Admin SDK
if (!getApps().length) {
  // In production, use service account credentials from environment variables
  // For local development, you can use Application Default Credentials or a service account JSON file

  const serviceAccount = (() => {
    const serviceAccountJSON = process.env.FIREBASE_SERVICE_ACCOUNT;
    if (!serviceAccountJSON) {
      return undefined;
    }
    try {
      return JSON.parse(serviceAccountJSON);
    } catch (error) {
      console.error('Error parsing FIREBASE_SERVICE_ACCOUNT:', error);
      return undefined;
    }
  })();

  initializeApp({
    credential: serviceAccount ? cert(serviceAccount) : applicationDefault(),
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID?.trim(),
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET?.trim(),
  });
}

export const adminDb = getFirestore();
export const adminStorage = getStorage();
