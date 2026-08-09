
/**
 * Request DTOs
 */

import { AccountType } from "../../../types";
import { DevicePlatform, DeviceType } from "../types/pairing.types";

export interface GeneratePairCodeRequestDto {
    deviceId: string;
}

/**
 * Response DTOs
 */

export interface GeneratePairCodeResponseDto {
    id: string;
    pairCode: string;
    expiresAt: Date;
}
