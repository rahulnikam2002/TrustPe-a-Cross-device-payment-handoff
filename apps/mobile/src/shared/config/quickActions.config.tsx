import { Ionicons } from '@expo/vector-icons';
import { RootStackParamList } from '../../navigation/types';

export type QuickActionVatiant = 'blue' | 'green' | 'orange' | 'purple';

export interface QuickAction {
    id: string;
    title: string;
    description: string;
    icon: keyof typeof Ionicons.glyphMap;
    variant: QuickActionVatiant;
    redirectScreenName: keyof RootStackParamList;
}

export const quickActionsConfig: QuickAction[] = [
    {
        id: "SCAN_QR",
        title: 'Scan QR Code',
        description: 'Scan any merchant QR\nto request payment',
        icon: 'qr-code',
        redirectScreenName: "Scanner",
        variant: 'blue'
    },
    {
        id: "PAYMENT_HISTORY",
        title: 'Payment History',
        description: 'View all your payment\nrequests',
        icon: 'document-text-outline',
        redirectScreenName: "Scanner",
        variant: 'purple'
    },
    {
        id: "MY_DEVICES",
        title: 'My Devices',
        description: 'Manage your trusted\ndevices',
        icon: 'phone-portrait-outline',
        redirectScreenName: "Scanner",
        variant: 'green'
    },
    {
        id: "PAIR_DEVICE",
        title: 'Pair New Device',
        description: 'Connect new trusted\ndevice',
        icon: 'clipboard-outline',
        redirectScreenName: "Scanner",
        variant: 'orange'
    }
];