import { UpiPaymentData } from '../../types';

export const parseUpiUri = (uri: string): UpiPaymentData | null => {
    try {
        if (!uri.startsWith('upi://pay')) {
            return null;
        }

        const url = new URL(uri);
        const params = url.searchParams;

        const upiId = params.get('pa') ?? '';
        const merchantName = params.get('pn') ?? '';
        const amount = params.get('am') ?? '';
        const note = params.get('tn') ?? '';
        const currency = params.get('cu') ?? 'INR';

        if (!upiId) {
            return null;
        }

        return { upiId, merchantName, amount, note, currency };
    } catch {
        return null;
    }
};

export const buildUpiUri = (data: {
    upiId: string;
    merchantName: string;
    amount: number;
    note: string;
    currency?: string;
}): string => {
    const params = new URLSearchParams({
        pa: data.upiId,
        pn: data.merchantName,
        am: String(data.amount),
        tn: data.note,
        cu: data.currency ?? 'INR',
    });
    return `upi://pay?${params.toString()}`;
};
