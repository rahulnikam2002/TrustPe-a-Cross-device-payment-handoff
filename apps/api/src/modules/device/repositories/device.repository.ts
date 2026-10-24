import { ClientSession, Model } from "mongoose";
import { IDeviceRepository } from "./device.repository.interface";
import { RegisterDeviceRequestDto } from "../dto";
import { DeviceType, IDevice } from "../types/user.types";
import { ConflictError } from "../../../errors";

export class DeviceRepository implements IDeviceRepository {
    constructor(
        private readonly deviceModel: Model<IDevice>
    ) { }

    async registerDevice(dto: RegisterDeviceRequestDto): Promise<IDevice> {
        return (await this.deviceModel.create(dto)).toObject();
    }

    async findDeviceById(deviceId: string): Promise<IDevice | null> {
        return await this.deviceModel
            .findOne({ deviceId })
            .lean()
            .exec();
    }

    async updateDevice(
        deviceId: string,
        updateData: IDevice
    ): Promise<IDevice | null> {
        return await this.deviceModel
            .findOneAndUpdate(
                { deviceId },
                updateData,
                { new: true }
            )
            .lean()
            .exec();
    }

    async checkDeviceType(
        deviceId: string,
        deviceType: DeviceType
    ): Promise<boolean> {
        return await this.deviceModel.exists({
            deviceId,
            deviceType,
        }) !== null;
    }

    async updatePairedDeviceIds(
        primaryDeviceId: string,
        trustedDeviceId: string,
        session: ClientSession,
    ): Promise<void> {
        const primaryResult = await this.deviceModel.updateOne(
            {
                deviceId: primaryDeviceId,
                pairedDeviceId: null,
            },
            {
                $set: {
                    pairedDeviceId: trustedDeviceId,
                },
            },
            { session },
        );

        if (primaryResult.matchedCount !== 1) {
            throw new ConflictError(
                `Primary device ${primaryDeviceId} is already paired or does not exist.`,
            );
        }

        const trustedResult = await this.deviceModel.updateOne(
            {
                deviceId: trustedDeviceId,
                pairedDeviceId: null,
            },
            {
                $set: {
                    pairedDeviceId: primaryDeviceId,
                },
            },
            { session },
        );

        if (trustedResult.matchedCount !== 1) {
            throw new ConflictError(
                `Trusted device ${trustedDeviceId} is already paired or does not exist.`,
            );
        }
    }
}