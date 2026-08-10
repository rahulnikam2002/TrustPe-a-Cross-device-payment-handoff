import { IPairingDeviceService } from "./pairing.service.interface";
import { logger } from "../../../config/logger";
import { IPairingDeviceRepository } from "../repositories";
import { ConnectWithPrimaryDeviceRequestDto, ConnectWithPrimaryDeviceResponseDto, GeneratePairCodeRequestDto, GeneratePairCodeResponseDto } from "../dto";
import { DeviceType, IDevicePair, IPairingSession } from "../types/pairing.types";
import { IDeviceService } from "../../device/services";
import { BadRequestError, ConflictError, NotFoundError } from "../../../errors";
import { PairedStatus } from "../../../types";
import { generatePairingCode, hashPairingCode } from "../utils/generators";
import mongoose from "mongoose";


export class PairingDeviceService implements IPairingDeviceService {
    constructor(
        private readonly pairingDeviceRepository: IPairingDeviceRepository,
        private readonly deviceService: IDeviceService,
    ) { }

    async generatePairingCode(
        dto: GeneratePairCodeRequestDto,
    ): Promise<GeneratePairCodeResponseDto> {
        logger.info(
            `Pairing code generation requested for device: ${dto.deviceId}`,
        );

        // Check if the device is registered.
        const isDeviceRegistered = await this.deviceService.findByDeviceId(
            dto.deviceId,
        );

        if (!isDeviceRegistered) {
            logger.warn(
                `Pairing code generation failed: device not registered. deviceId=${dto.deviceId}`,
            );

            throw new BadRequestError(
                `Device with ID ${dto.deviceId} is not registered. Please register the device before generating a pairing code.`,
            );
        }

        // Check if the device is a primary device.
        const isPrimaryDevice = await this.deviceService.checkDeviceType(
            dto.deviceId,
            DeviceType.PRIMARY,
        );

        if (!isPrimaryDevice) {
            logger.warn(
                `Pairing code generation failed: device is not a primary device. deviceId=${dto.deviceId}`,
            );

            throw new NotFoundError(
                `Device with ID ${dto.deviceId} is not a primary device. Only primary devices can generate pairing codes.`,
            );
        }

        // Generate a new pairing code.
        const { hashedPairingCode, expiresAt, pairingCode } =
            this.getPairingCode();

        const pairingSession: IPairingSession = {
            primaryDeviceId: dto.deviceId,
            pairCode: hashedPairingCode,
            createdAt: new Date(),
            expiresAt,
            pairedStatus: PairedStatus.PENDING,
            trustedDeviceId: null,
        };

        // Check if a pairing session already exists.
        const pairingSessionStatus =
            await this.pairingDeviceRepository.getPairingSessionStatusForPrimaryDevice(
                dto.deviceId,
            );

        let savedPairingSession: IPairingSession;

        if (pairingSessionStatus === PairedStatus.PENDING) {
            // Existing pending session → replace it with a new code.
            logger.info(
                `Existing pending pairing session found. Generating a new pairing code. deviceId=${dto.deviceId}`,
            );

            savedPairingSession =
                await this.pairingDeviceRepository.updatePairingSession(
                    dto.deviceId,
                    pairingSession,
                );
        } else {
            // No existing pending session → create a new session.
            savedPairingSession =
                await this.pairingDeviceRepository.savePairingSession(
                    pairingSession,
                );
        }

        logger.info(
            `Pairing code generated successfully. deviceId=${dto.deviceId}, expiresAt=${expiresAt.toISOString()}`,
        );

        return this.mapToUserResponseDto({
            ...savedPairingSession,
            pairCode: pairingCode,
        });
    }

    getPairingCode(): { hashedPairingCode: string; expiresAt: Date; pairingCode: string } {
        const pairingCode = generatePairingCode();
        const hashedPairingCode = hashPairingCode(pairingCode);
        const expiresAt = new Date(Date.now() + 5 * 60 * 1000);

        return { hashedPairingCode, expiresAt, pairingCode };
    }


    async connectWithPrimaryDevice(
        dto: ConnectWithPrimaryDeviceRequestDto,
    ): Promise<ConnectWithPrimaryDeviceResponseDto> {
        logger.info(
            `Connect with primary device requested. trustedDeviceId=${dto.paymentDeviceId}`,
        );

        // Check if the trusted device is registered.
        const isTrustedDeviceRegistered =
            await this.deviceService.findByDeviceId(
                dto.paymentDeviceId,
            );

        if (!isTrustedDeviceRegistered) {
            logger.warn(
                `Connect with primary device failed: trusted device not registered. trustedDeviceId=${dto.paymentDeviceId}`,
            );

            throw new BadRequestError(
                `Trusted device with ID ${dto.paymentDeviceId} is not registered. Please register the device before attempting to connect.`,
            );
        }

        // Check if the trusted device is a payment device.
        const isPaymentDevice =
            await this.deviceService.checkDeviceType(
                dto.paymentDeviceId,
                DeviceType.PAYMENT,
            );

        if (!isPaymentDevice) {
            logger.warn(
                `Connect with primary device failed: trusted device is not a payment device. trustedDeviceId=${dto.paymentDeviceId}`,
            );

            throw new BadRequestError(
                `Device with ID ${dto.paymentDeviceId} is not a payment device. Only payment devices can connect with primary devices.`,
            );
        }

        // Check if this trusted device is already paired
        // with a primary device.
        const pairingDeviceStatus =
            await this.pairingDeviceRepository
                .getPairingStatusForPaymentDevice(
                    dto.paymentDeviceId,
                );

        if (pairingDeviceStatus === PairedStatus.PAIRED) {
            logger.warn(
                `Connect with primary device rejected: trusted device is already paired. trustedDeviceId=${dto.paymentDeviceId}`,
            );

            throw new ConflictError(
                `Device with ID ${dto.paymentDeviceId} is already paired with a primary device. Cannot connect with another primary device.`,
            );
        }

        const hashedPairingCode =
            hashPairingCode(dto.pairCode);

        const mongoSession =
            await mongoose.startSession();

        try {
            let savedDevicePairingData: IDevicePair;

            await mongoSession.withTransaction(
                async () => {
                    // Atomically claim the temporary pairing session.
                    const pairingSession =
                        await this.pairingDeviceRepository
                            .getAndUpdatePairingSession(
                                hashedPairingCode,
                                mongoSession,
                            );

                    if (!pairingSession) {
                        logger.warn(
                            `Connect with primary device failed: invalid, expired, or already used pairing code. pairCode=${dto.pairCode}`,
                        );

                        throw new NotFoundError(
                            `Invalid pairing code provided. Please ensure the pairing code is correct and try again.`,
                        );
                    }

                    const completePairingDevice: IDevicePair = {
                        pairedStatus: PairedStatus.PAIRED,
                        primaryDeviceId:
                            pairingSession.primaryDeviceId,
                        trustedDeviceId:
                            dto.paymentDeviceId,
                        relationship:
                            dto.relationship,
                    };

                    // Create permanent DevicePairing record.
                    savedDevicePairingData =
                        await this.pairingDeviceRepository
                            .saveDevicePairingData(
                                completePairingDevice,
                                mongoSession,
                            );

                    // Delete temporary pairing session.
                    await this.pairingDeviceRepository
                        .deletePairingSessionById(
                            pairingSession._id,
                            mongoSession,
                        );
                },
            );

            logger.info(
                `Connect with primary device successful. trustedDeviceId=${dto.paymentDeviceId}, primaryDeviceId=${savedDevicePairingData!.primaryDeviceId}`,
            );

            return this.mapToConnectResponseDto(
                savedDevicePairingData!,
            );
        } finally {
            await mongoSession.endSession();
        }
    }

    private mapToConnectResponseDto(pairingData: any): ConnectWithPrimaryDeviceResponseDto {
        return {
            id: pairingData._id,
            createdAt: pairingData.createdAt,
            primaryDeviceId: pairingData.primaryDeviceId,
            relationship: pairingData.relationship,
        }
    }

    // helper method to map pairing session data to response DTO
    private mapToUserResponseDto(pairingData: any): GeneratePairCodeResponseDto {
        return {
            id: pairingData._id,
            pairCode: pairingData.pairCode,
            expiresAt: pairingData.expiresAt,
        };
    }
}
