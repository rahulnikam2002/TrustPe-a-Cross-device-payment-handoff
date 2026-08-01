import * as admin from 'firebase-admin';
import { cert } from 'firebase-admin/app';
import path from 'path';
import fs from 'fs';

export const initFirebase = (): void => {
    const serviceAccountPath = path.join(__dirname, '../../firebase-service-account.json');

    if (!fs.existsSync(serviceAccountPath)) {
        console.warn('[FIREBASE] firebase-service-account.json not found. FCM will not work.');
        return;
    }

    const serviceAccount = JSON.parse(fs.readFileSync(serviceAccountPath, 'utf-8'));

    admin.initializeApp({
        credential: cert(serviceAccount),
    });

    console.log('[FIREBASE] Initialized');
};
