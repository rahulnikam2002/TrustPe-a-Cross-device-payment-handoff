import { DevicePairRelationship, PairedStatus } from "../../../types";

export interface IPairingSession {
    pairCode: string;
    primaryDeviceId: string;
    trustedDeviceId: string | null;
    expiresAt: Date;
    pairedStatus: PairedStatus;
    createdAt: Date;
}

export interface IDevicePair {
    primaryDeviceId: string;
    trustedDeviceId: string;
    relationship: DevicePairRelationship;
    pairedStatus: PairedStatus
}

export enum DeviceType {
    PRIMARY = 'PRIMARY',
    PAYMENT = 'PAYMENT',
}

export enum DevicePlatform {
    ANDROID = 'ANDROID',
    IOS = 'IOS',
}

export enum DeviceStatus {
    ACTIVE = 'active',
    INACTIVE = 'inactive',
}