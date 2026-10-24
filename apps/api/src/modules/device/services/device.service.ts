import { ClientSession } from "mongoose";
import { IDeviceService } from "./deive.service.interface";
import { logger } from "../../../config/logger";
import { IDeviceRepository } from "../repositories";
import {
    GetPairedDeviceInfoResponseDto,
    RegisterDeviceRequestDto,
    RegisterDeviceResponseDto,
} from "../dto";
import { DeviceStatus, DeviceType } from "../types/user.types";

export class DeviceService implements IDeviceService {
    constructor(
        private readonly deviceRepository: IDeviceRepository,
    ) { }

    async registerDevice(
        dto: RegisterDeviceRequestDto,
    ): Promise<RegisterDeviceResponseDto> {
        const isDeviceRegistered =
            await this.deviceRepository.findDeviceById(dto.deviceId);

        logger.info(
            `Checking if device with ID ${dto.deviceId} is already registered: ${isDeviceRegistered ? "Yes" : "No"
            }`,
        );

        if (isDeviceRegistered) {
            logger.info(
                `Device with ID ${dto.deviceId} is already registered. Updating device information.`,
            );

            const updatedDevice =
                await this.deviceRepository.updateDevice(dto.deviceId, {
                    deviceName: dto.deviceName,
                    createdAt: isDeviceRegistered.createdAt,
                    updatedAt: new Date(),
                    userId: isDeviceRegistered.userId,
                    platform: dto.platform,
                    deviceId: dto.deviceId,
                    deviceType: dto.deviceType,
                    pushToken:
                        dto.pushToken ?? isDeviceRegistered.pushToken,
                    isOnline: isDeviceRegistered.isOnline,
                    lastActiveAt: isDeviceRegistered.lastActiveAt,
                    pairedDeviceId: isDeviceRegistered.pairedDeviceId,
                    status: isDeviceRegistered.status,
                } as any);

            if (!updatedDevice) {
                throw new Error(
                    `Failed to update device ${dto.deviceId}.`,
                );
            }

            logger.info(
                `Device with ID ${dto.deviceId} updated successfully.`,
            );

            return this.mapToUserResponseDto(updatedDevice);
        }

        logger.info(
            `Device with ID ${dto.deviceId} is not registered. Registering new device.`,
        );

        const newDevice = await this.deviceRepository.registerDevice({
            ...dto,
            userId: dto.userId,
            deviceType: dto.deviceType,
            isOnline: true,
            lastActiveAt: new Date(),
            pairedDeviceId: null,
            status: DeviceStatus.ACTIVE,
        } as any);

        logger.info(
            `Device with ID ${dto.deviceId} registered successfully.`,
        );

        return this.mapToUserResponseDto(newDevice);
    }

    async findByDeviceId(
        deviceId: string,
    ): Promise<RegisterDeviceResponseDto | null> {
        const device =
            await this.deviceRepository.findDeviceById(deviceId);

        if (!device) {
            logger.info(`Device with ID ${deviceId} not found.`);
            return null;
        }

        logger.info(`Device with ID ${deviceId} found.`);

        return this.mapToUserResponseDto(device);
    }

    async checkDeviceType(
        deviceId: string,
        deviceType: DeviceType,
    ): Promise<boolean> {
        const isDeviceTypeValid =
            await this.deviceRepository.checkDeviceType(
                deviceId,
                deviceType,
            );

        logger.info(
            `Checking if device with ID ${deviceId} has type ${deviceType}: ${isDeviceTypeValid ? "Yes" : "No"
            }`,
        );

        return isDeviceTypeValid;
    }

    async updatePairedDeviceIds(
        primaryDeviceId: string,
        trustedDeviceId: string,
        session: ClientSession,
    ): Promise<void> {
        logger.info(
            `Updating paired device references. primaryDeviceId=${primaryDeviceId}, trustedDeviceId=${trustedDeviceId}`,
        );

        await this.deviceRepository.updatePairedDeviceIds(
            primaryDeviceId,
            trustedDeviceId,
            session,
        );

        logger.info(
            `Paired device references updated successfully. primaryDeviceId=${primaryDeviceId}, trustedDeviceId=${trustedDeviceId}`,
        );
    }

    private mapToUserResponseDto(
        device: any,
    ): RegisterDeviceResponseDto {
        return {
            id: device._id.toString(),
            deviceId: device.deviceId,
            deviceName: device.deviceName,
            platform: device.platform,
            pushToken: device.pushToken,
            accountType: device.accountType,
            deviceType: device.deviceType,
            pairedDeviceId: device.pairedDeviceId
        };
    }

    async getPairedDevices(deviceId: string): Promise<GetPairedDeviceInfoResponseDto> {
        const details = await this.findByDeviceId(deviceId);
        return {
            isPaired: details?.pairedDeviceId ? true : false,
            pairedDevice: {
                deviceId: details?.pairedDeviceId,
                deviceName: details?.deviceName,
                deviceType: details?.deviceType,
                platform: details?.platform,
            }
        }

    }
}