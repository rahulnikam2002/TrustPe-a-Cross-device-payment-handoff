import { PairedStatus } from "../../../types";

export interface IPairingSession {
    pairCode: string;
    primaryDeviceId: string;
    trustedDeviceId: string | null;
    expiresAt: Date;
    pairedStatus: PairedStatus;
    createdAt: Date;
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