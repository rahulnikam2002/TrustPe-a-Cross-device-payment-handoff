
/**
 * Request DTOs
 */

import { AccountType } from "../../../types";
import { DevicePlatform, DeviceType } from "../types/user.types";

export interface RegisterDeviceRequestDto {
    deviceId: string;
    deviceName: string;
    deviceType: DeviceType,
    platform: DevicePlatform;
    pushToken?: string;
    userId: string;
}

/**
 * Response DTOs
 */

export interface RegisterDeviceResponseDto {
    id: string;
    deviceId: string;
    deviceName: string;
    platform: DevicePlatform;
    pushToken?: string;
    accountType: AccountType;
    deviceType: DeviceType;
    pairedDeviceId?: string
}
