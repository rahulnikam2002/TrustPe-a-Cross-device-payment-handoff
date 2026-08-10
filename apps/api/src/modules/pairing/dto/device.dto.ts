

/**
 * Request DTOs
 */

import { DevicePairRelationship } from "../../../types";

export interface GeneratePairCodeRequestDto {
    deviceId: string;
}

export interface ConnectWithPrimaryDeviceRequestDto {
    paymentDeviceId: string;
    relationship: DevicePairRelationship;
    pairCode: string;
}


/**
 * Response DTOs
 */

export interface GeneratePairCodeResponseDto {
    id: string;
    pairCode: string;
    expiresAt: Date;
}

export interface ConnectWithPrimaryDeviceResponseDto {
    id: string;
    primaryDeviceId: string;
    relationship: DevicePairRelationship;
    createdAt: Date;
}