export enum DeviceType {
    PRIMARY = 'PRIMARY',
    PAYMENT = 'PAYMENT',
}

export enum PaymentStatus {
    PENDING = 'PENDING',
    DELIVERED = 'DELIVERED',
    OPENED = 'OPENED',
    APPROVED = 'APPROVED',
    REJECTED = 'REJECTED',
    EXPIRED = 'EXPIRED',
    CANCELLED = 'CANCELLED',
}

export enum PaymentMode {
    UPI = 'UPI',
}

export interface RegisterDeviceBody {
    deviceId: string;
    deviceType: DeviceType;
    deviceName?: string;
    platform?: string;
    expoPushToken: string;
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

export interface ConnectPairingBody {
    pairingCode: string;
    deviceId: string;
    deviceType: DeviceType;
    deviceName?: string;
    platform?: string;
    expoPushToken: string;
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
