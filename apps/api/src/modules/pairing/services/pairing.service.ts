import { IPairingDeviceService } from "./pairing.service.interface";
import { logger } from "../../../config/logger";
import { IPairingDeviceRepository } from "../repositories";
import { GeneratePairCodeRequestDto, GeneratePairCodeResponseDto } from "../dto";
import { DeviceType, IPairingSession } from "../types/pairing.types";
import { IDeviceService } from "../../device/services";
import { BadRequestError, ConflictError, NotFoundError } from "../../../errors";
import { PairedStatus } from "../../../types";
import { generatePairingCode, hashPairingCode } from "../utils/generators";

export class PairingDeviceService implements IPairingDeviceService {
    constructor(
        private readonly pairingDeviceRepository: IPairingDeviceRepository,
        private readonly deviceService: IDeviceService,
    ) { }

    async generatePairingCode(dto: GeneratePairCodeRequestDto): Promise<GeneratePairCodeResponseDto> {
        logger.info(`Pairing code generation requested for device: ${dto.deviceId}`);

        // Check if the device is registered.
        const isDeviceRegistered = await this.deviceService.findByDeviceId(dto.deviceId);

        if (!isDeviceRegistered) {
            logger.warn(`Pairing code generation failed: device not registered. deviceId=${dto.deviceId}`);

            throw new BadRequestError(
                `Device with ID ${dto.deviceId} is not registered. Please register the device before generating a pairing code.`,
            );
        }

        // Check if the device is a primary device.
        const isPrimaryDevice = await this.deviceService.checkDeviceType(dto.deviceId, DeviceType.PRIMARY);

        if (!isPrimaryDevice) {
            logger.warn(`Pairing code generation failed: device is not a primary device. deviceId=${dto.deviceId}`);

            throw new NotFoundError(
                `Device with ID ${dto.deviceId} is not a primary device. Only primary devices can generate pairing codes.`,
            );
        }

        // Check for an existing pending pairing session.
        const pairingSessionStatus = await this.pairingDeviceRepository.getPairingSessionStatus(dto.deviceId);

        if (pairingSessionStatus === PairedStatus.PENDING) {
            logger.warn(`Pairing code generation rejected: pending pairing session already exists. deviceId=${dto.deviceId}`);

            throw new ConflictError(
                `Device with ID ${dto.deviceId} already has a pending pairing session. Cannot generate a new pairing code.`,
            );
        }

        // Generate and hash the pairing code.
        const pairingCode = generatePairingCode();
        const hashedPairingCode = hashPairingCode(pairingCode);

        const expiresAt = new Date(Date.now() + 5 * 60 * 1000);

        const pairingSession: IPairingSession = {
            primaryDeviceId: dto.deviceId,
            pairCode: hashedPairingCode,
            createdAt: new Date(),
            expiresAt,
            pairedStatus: PairedStatus.PENDING,
            trustedDeviceId: null,
        };

        // Save pairing session.
        const savedPairingSession = await this.pairingDeviceRepository.savePairingSession(pairingSession);

        logger.info(`Pairing code generated successfully. deviceId=${dto.deviceId}, expiresAt=${expiresAt.toISOString()}`);

        return this.mapToUserResponseDto({
            ...savedPairingSession,
            pairCode: pairingCode,
        });
    }

    private mapToUserResponseDto(pairingData: any): GeneratePairCodeResponseDto {
        return {
            id: pairingData._id,
            pairCode: pairingData.pairCode,
            expiresAt: pairingData.expiresAt,
        };
    }
}
