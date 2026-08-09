

/**
 * Request DTOs
 */

import { DevicePairRelationship } from "../../../types";

export interface GeneratePairCodeRequestDto {
    deviceId: string;
}

export interface PairDeviceRequestDto {
    deviceId: string;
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

export interface PairDeviceResponseDto {
    id: string;
}