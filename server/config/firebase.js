import admin from 'firebase-admin';
import { logger } from '../utils/logger.js';

export const initializeFirebaseAdmin = () => {
  try {
    const serviceAccountKey = process.env.FIREBASE_SERVICE_ACCOUNT_KEY;

    if (!serviceAccountKey) {
      throw new Error('FIREBASE_SERVICE_ACCOUNT_KEY is not defined...');
    }

    const serviceAccount = JSON.parse(serviceAccountKey);

    if (admin.apps.length === 0) {
      admin.initializeApp({
        credential: admin.credential.cert(serviceAccount)
      });
      logger.info('✅ Firebase Admin SDK initialized successfully.');
    }
  } catch (error) {
    logger.error(`❌ Error initializing Firebase Admin SDK: ${error.message}`);
    process.exit(1);
  }
};

export default admin;
