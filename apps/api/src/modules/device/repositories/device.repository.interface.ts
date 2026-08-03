import { RegisterDeviceRequestDto } from "../dto";
import { IDevice } from "../types/user.types";

export interface IDeviceRepository {
    registerDevice(dto: RegisterDeviceRequestDto): Promise<IDevice>;
    findDeviceById(deviceId: string): Promise<IDevice | null>;
    updateDevice(deviceId: string, updateData: IDevice): Promise<IDevice | null>;
}