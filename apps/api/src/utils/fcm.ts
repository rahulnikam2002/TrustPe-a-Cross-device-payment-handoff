import { Expo, ExpoPushMessage } from 'expo-server-sdk';

const expo = new Expo();

export const PAYMENT_REQUEST_CATEGORY = 'PAYMENT_REQUEST_ACTIONS';

export const sendPaymentNotification = async (
    expoPushToken: string,
    payload: {
        paymentRequestId: string;
        merchantName: string;
        upiId: string;
        amount: number;
        note: string;
        createdAt: string;
    }
): Promise<void> => {
    if (!Expo.isExpoPushToken(expoPushToken)) {
        throw new Error('Invalid Expo Push Token');
    }

    const messages: ExpoPushMessage[] = [
        {
            to: expoPushToken,
            sound: 'default',
            title: `₹${payload.amount} · ${payload.merchantName}`,
            subtitle: 'Payment Request',
            body: 'Tap to approve or reject this payment request.',
            priority: 'high',
            categoryId: PAYMENT_REQUEST_CATEGORY,
            data: {
                type: 'PAYMENT_REQUEST',
                paymentRequestId: payload.paymentRequestId,
                merchantName: payload.merchantName,
                upiId: payload.upiId,
                amount: payload.amount,
                note: payload.note,
                requestTime: payload.createdAt,
            },
        },
    ];

    const chunks = expo.chunkPushNotifications(messages);

    for (const chunk of chunks) {
        const tickets = await expo.sendPushNotificationsAsync(chunk);
        console.log('Expo Tickets:', tickets);
    }
};