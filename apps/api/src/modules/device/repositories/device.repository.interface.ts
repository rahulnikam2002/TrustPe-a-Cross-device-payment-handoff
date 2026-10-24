import { ClientSession } from "mongoose";
import { RegisterDeviceRequestDto } from "../dto";
import { DeviceType, IDevice } from "../types/user.types";

export interface IDeviceRepository {
    registerDevice(dto: RegisterDeviceRequestDto): Promise<IDevice>;
    findDeviceById(deviceId: string): Promise<IDevice | null>;
    updateDevice(deviceId: string, updateData: IDevice): Promise<IDevice | null>;
    checkDeviceType(deviceId: string, deviceType: DeviceType): Promise<boolean>;
    updatePairedDeviceIds(primaryDeviceId: string,
        trustedDeviceId: string,
        session: ClientSession): Promise<void>
}