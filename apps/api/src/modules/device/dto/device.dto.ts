
/**
 * Request DTOs
 */

import { AccountType } from "../../../types";
import { DevicePlatform, DeviceStatus, DeviceType } from "../types/user.types";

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