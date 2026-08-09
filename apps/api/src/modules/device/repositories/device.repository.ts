import { Model } from "mongoose";
import { IDeviceRepository } from "./device.repository.interface";
import { RegisterDeviceRequestDto } from "../dto";
import { DeviceType, IDevice } from "../types/user.types";

export class DeviceRepository implements IDeviceRepository {
    constructor(
        private readonly deviceModel: Model<IDevice>
    ) { }

    async registerDevice(dto: RegisterDeviceRequestDto): Promise<IDevice> {
        return (await this.deviceModel.create(dto)).toObject()
    }

    async findDeviceById(deviceId: string): Promise<IDevice | null> {
        return await this.deviceModel.findOne({ deviceId }).lean().exec();
    }

    async updateDevice(deviceId: string, updateData: IDevice): Promise<IDevice | null> {
        return await this.deviceModel.findOneAndUpdate({ deviceId }, updateData, { new: true }).lean().exec();
    }

    async checkDeviceType(deviceId: string, deviceType: DeviceType): Promise<boolean> {
        return await this.deviceModel.exists({ deviceId, deviceType }) !== null;
    }

}