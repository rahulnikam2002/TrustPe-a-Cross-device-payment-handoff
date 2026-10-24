import { ClientSession } from "mongoose";
import { GetPairedDeviceInfoResponseDto, RegisterDeviceRequestDto, RegisterDeviceResponseDto } from "../dto";
import { DeviceType } from "../types/user.types";

export interface IDeviceService {
    registerDevice(dto: RegisterDeviceRequestDto): Promise<RegisterDeviceResponseDto>;
    findByDeviceId(deviceId: string): Promise<RegisterDeviceResponseDto | null>;
    checkDeviceType(deviceId: string, deviceType: DeviceType): Promise<boolean>;
    updatePairedDeviceIds(primaryDeviceId: string,
        trustedDeviceId: string,
        session: ClientSession): Promise<void>
    getPairedDevices(deviceId: string): Promise<GetPairedDeviceInfoResponseDto>
}