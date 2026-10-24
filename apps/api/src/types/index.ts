import { PaymentStatus } from "@trustpe/types";

export enum NotificationTokenProvider {
    EXPO = 'EXPO',
    FCM = 'FCM',
}

// export enum PaymentStatus {
//     PENDING = 'PENDING',
//     DELIVERED = 'DELIVERED',
//     OPENED = 'OPENED',
//     APPROVED = 'APPROVED',
//     REJECTED = 'REJECTED',
//     EXPIRED = 'EXPIRED',
//     CANCELLED = 'CANCELLED',
// }

export enum PaymentMode {
    UPI = 'UPI',
}

export enum AccountType {
    USER = "USER",
    ADMIN = "ADMIN",
}

export enum AuthProvider {
    GOOGLE = "GOOGLE",
    EMAIL = "EMAIL",
}

export enum PairedStatus {
    PENDING = "PENDING",
    PAIRED = "PAIRED",
    UNPAIRED = "UNPAIRED",
}

export enum DevicePairRelationship {
    SLEF = 'SELF',
    FATHER = 'FATHER',
    MOTHER = 'MOTHER',
    SON = 'SON',
    DAUGHTER = 'DAUGHTER',
    HUSBAND = 'HUSBAND',
    WIFE = 'WIFE',
    BROTHER = 'BROTHER',
    SISTER = 'SISTER',
    FRIEND = 'FRIEND',
    GRAND_FATHER = 'GRAND_FATHER',
    GRAND_MOTHER = 'GRAND_MOTHER',
    GRAND_SON = 'GRAND_SON',
    GRAND_DAUGHTER = 'GRAND_DAUGHTER',
    UNCLE = 'UNCLE',
    AUNT = 'AUNT',
    OTHER = 'OTHER',
}

export interface CreatePaymentRequestBody {
    merchantName: string;
    upiId: string;
    amount: number;
    note?: string;
    deviceId?: string;
}

export interface UpdatePaymentStatusBody {
    paymentRequestId: string;
    status: PaymentStatus;
    deviceId?: string;
    approvedBy?: string;
}

export interface GeneratePairingCodeBody {
    deviceId: string;
}


export interface RenameDeviceBody {
    name: string;
}

export interface PaginationQuery {
    page?: string;
    limit?: string;
    sort?: 'asc' | 'desc';
}

export interface ApiResponse<T = unknown> {
    success: boolean;
    data?: T;
    message?: string;
    meta?: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    };
}

export interface JwtPayload {
    email: string;
    accountType: AccountType;
}