import * as Notifications from 'expo-notifications';
import { Linking } from 'react-native';
import { paymentApi } from './api/payment.api';
import { buildUpiUri } from '../utils/upiParser';
import { toast } from '../store/toastStore';
import { useDeviceStore } from '../store/deviceStore';
import { navigate } from '../../navigation/navigationRef';
import { NotificationPayload } from '../../types';
import { getErrorMessage } from './api/client';
import { PaymentStatus } from '@trustpe/types';

export const PAYMENT_REQUEST_CATEGORY = 'PAYMENT_REQUEST_ACTIONS';
export const APPROVE_ACTION = 'approve';
export const REJECT_ACTION = 'reject';

Notifications.setNotificationHandler({
    handleNotification: async () => ({
        shouldShowBanner: true,
        shouldShowList: true,
        shouldPlaySound: true,
        shouldSetBadge: false,
    }),
});

export async function registerNotificationCategories(): Promise<void> {
    await Notifications.setNotificationCategoryAsync(PAYMENT_REQUEST_CATEGORY, [
        {
            identifier: APPROVE_ACTION,
            buttonTitle: 'Approve',
            options: { opensAppToForeground: true },
        },
        {
            identifier: REJECT_ACTION,
            buttonTitle: 'Reject',
            options: { opensAppToForeground: true, isDestructive: true },
        },
    ]);
}

const extractPayload = (data: unknown): NotificationPayload | null => {
    const payload = data as Partial<NotificationPayload> & { type?: string };
    if (!payload?.paymentRequestId) return null;
    return {
        paymentRequestId: payload.paymentRequestId,
        merchantName: payload.merchantName ?? '',
        upiId: payload.upiId ?? '',
        amount: payload.amount ?? '0',
        note: payload.note ?? '',
        requestTime: payload.requestTime,
    };
};

export async function handleNotificationResponse(
    response: Notifications.NotificationResponse
): Promise<void> {
    const payload = extractPayload(response.notification.request.content.data);
    if (!payload) return;

    const { deviceName, deviceId } = useDeviceStore.getState();
    const actionIdentifier = response.actionIdentifier;

    if (actionIdentifier === APPROVE_ACTION) {
        try {
            const upiUri = buildUpiUri({
                upiId: payload.upiId,
                merchantName: payload.merchantName,
                amount: parseFloat(payload.amount),
                note: payload.note,
            });

            await paymentApi.updateStatus({
                paymentRequestId: payload.paymentRequestId,
                status: PaymentStatus.APPROVED,
                approvedBy: deviceName ?? undefined,
                deviceId: deviceId ?? undefined,
            });

            await Linking.openURL(upiUri);
        } catch (error) {
            toast.error(getErrorMessage(error, 'Could not approve payment.'));
        }
        return;
    }

    if (actionIdentifier === REJECT_ACTION) {
        try {
            await paymentApi.updateStatus({
                paymentRequestId: payload.paymentRequestId,
                status: PaymentStatus.REJECTED,
                deviceId: deviceId ?? undefined,
            });
            toast.info('Payment request rejected');
        } catch (error) {
            toast.error(getErrorMessage(error, 'Could not reject payment.'));
        }
        return;
    }

    // Default tap - navigate straight to the Approval screen, no manual search required.
    navigate('Approval', { payload });
}
