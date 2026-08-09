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
}

export interface GeneratePairCodeResponseDto {
    id: string;
    pairCode: string;
    expiresAt: Date;
}


export type DeviceRole = "PRIMARY" | "PAYMENT";