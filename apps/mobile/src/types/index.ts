import { categoryOfPayment, PaymentStatus } from "@trustpe/types";
import { RootStackParamList } from "../navigation/types";
import { Ionicons } from "@expo/vector-icons";

export enum DeviceType {
    PRIMARY = 'PRIMARY',
    PAYMENT = 'PAYMENT',
}

// export enum PaymentStatus {
//     PENDING = 'Pending',
//     DELIVERED = 'Delivered',
//     OPENED = 'Opened',
//     APPROVED = 'Approved',
//     REJECTED = 'Rejected',
//     EXPIRED = 'Expired',
//     CANCELLED = 'Cancelled',
// }

// export type categoryOfPayment =
//     | "Grocery Shop"
//     | "Store"
//     | "Restaurant"
//     | "Online Shopping"
//     | "Travel"
//     | "Entertainment"
//     | "Fule"
//     | "Utilities"
//     | "Education"
//     | "Healthcare"
//     | "Transport"
//     | "Banking"
//     | "Business"
//     | "Mobile Recharge"
//     | "Finance"
//     | "Shopping Mall"
//     | "Home Services"
//     | "Courier"
//     | "Bills"
//     | "Other";


export interface UpiPaymentData {
    upiId: string;
    merchantName: string;
    amount: string | number;
    note?: string;
    currency?: string;
}

export interface PaymentRequest {
    _id: string;
    merchantName: string;
    upiId: string;
    amount: number;
    note: string;
    status: PaymentStatus;
    paymentMode: string;
    approvedBy: string | null;
    deviceId: string | null;
    createdAt: string;
    updatedAt: string;
}

export interface NotificationPayload {
    paymentRequestId: string;
    merchantName: string;
    upiId: string;
    amount: string;
    note: string;
    requestTime?: string;
}

export interface Device {
    _id: string;
    deviceId: string;
    deviceType: DeviceType;
    name: string;
    platform: string;
    expoPushToken: string;
    isOnline: boolean;
    batteryLevel: number | null;
    lastActiveAt: string;
    pairedDeviceId: string | null;
    createdAt: string;
    updatedAt: string;
}

export interface Pairing {
    _id: string;
    pairingCode: string;
    expiresAt: string;
    primaryDeviceId: string;
    secondaryDeviceId: string | null;
    paired: boolean;
    createdAt: string;
}

export interface ApiResponse<T = unknown> {
    success: boolean;
    data: T;
    message?: string;
    meta?: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    };
}


export type TrustedDeviceOnlineStatus = "Online" | "Offline"
export type TrustedDeviceType = "Android" | "iOS"

export interface TrustedDevice {
    deviceType: TrustedDeviceType;
    deviceName: string;
    lastSynced: string;
    manageHandlerScreen: keyof RootStackParamList;
    status: TrustedDeviceOnlineStatus;
}


export interface Payment extends UpiPaymentData {
    categoryOfPayment: categoryOfPayment;
    paymentStatus: PaymentStatus
    paymentTime?: string
    onPress?: () => void
    redirectScreen?: keyof RootStackParamList
}

export interface MerchantInfo {
    merchantName: string;
    upiId: string;
    verified: boolean;
    icon?: keyof typeof Ionicons.glyphMap;
}

export interface IPaymentRequestPendingScreenData {
    paymentRequestId: string | undefined,
    merchantName: string,
    merchantUpiId: string,
    note?: string,
    category?: categoryOfPayment,
    amount: Number
}