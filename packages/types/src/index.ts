export interface LoginUserDto {
    email: string;
    password: string;
}

export interface RegisterUserDto {
    userName: string;
    email: string;
    password: string;
}

export interface UserResponseDto {
    id: string;
    userName: string;
    email: string;
    fullName?: string;
    phoneNumber?: string;
    profilePicture?: string;
    accountType: "USER" | "ADMIN";
    isEmailVerified: boolean;
    isPhoneVerified: boolean;
    authToken: string;
}

export interface RegisterDeviceDto {
    deviceId: string;
    deviceName: string;
    deviceType: "PRIMARY" | "PAYMENT";
    platform: "IOS" | "ANDROID";
    pushToken?: string;
}

export interface GeneratePairingCodeDto {
    deviceId: string;
}

export enum AccountType {
    USER = "USER",
    ADMIN = "ADMIN",
}

export interface RegisterDeviceResponseDto {
    id: string;
    deviceId: string;
    deviceName: string;
    platform: "IOS" | "ANDROID";
    pushToken?: string;
    accountType: AccountType;
    deviceType: "PRIMARY" | "PAYMENT";
}

export interface GeneratePairCodeResponseDto {
    id: string;
    pairCode: string;
    expiresAt: Date;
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



export type DeviceRole = "PRIMARY" | "PAYMENT";


export interface ConnectWithPrimaryDeviceRequestDto {
    paymentDeviceId: string;
    relationship: DevicePairRelationship;
    pairCode: string;
}


export interface ConnectWithPrimaryDeviceResponseDto {
    id: string;
    primaryDeviceId: string;
    relationship: DevicePairRelationship;
    createdAt: Date;
}

export enum PaymentStatus {
    PENDING = 'Pending',
    DELIVERED = 'Delivered',
    OPENED = 'Opened',
    APPROVED = 'Approved',
    REJECTED = 'Rejected',
    EXPIRED = 'Expired',
    CANCELLED = 'Cancelled',
}

export type categoryOfPayment =
    | "Grocery Shop"
    | "Store"
    | "Restaurant"
    | "Online Shopping"
    | "Travel"
    | "Entertainment"
    | "Fule"
    | "Utilities"
    | "Education"
    | "Healthcare"
    | "Transport"
    | "Banking"
    | "Business"
    | "Mobile Recharge"
    | "Finance"
    | "Shopping Mall"
    | "Home Services"
    | "Courier"
    | "Bills"
    | "Other";

export enum DeviceType {
    PRIMARY = 'PRIMARY',
    PAYMENT = 'PAYMENT',
}

export enum DevicePlatform {
    ANDROID = 'ANDROID',
    IOS = 'IOS',
}

export interface PairedDeviceInfoDto {
    deviceId?: string;
    deviceName?: string;
    deviceType?: DeviceType;
    platform?: DevicePlatform;
}

export interface GetPairedDeviceInfoResponseDto {
    isPaired: boolean;
    pairedDevice?: PairedDeviceInfoDto | null;
}

export interface SendPaymentRequestDto {
    trustedDeviceId: string,
    primaryDeviceId: string,
    userId?: string,
    merchantName?: string,
    merchantUpiId: string,
    amountPaise: number,
    note: string,
    category?: categoryOfPayment
}

export interface SendPaymentRequestResponseDto {
    success: boolean,
    paymentRequestId: string
}