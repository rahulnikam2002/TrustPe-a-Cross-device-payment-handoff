import { ConnectWithPrimaryDeviceRequestDto, ConnectWithPrimaryDeviceResponseDto, GeneratePairCodeRequestDto, GeneratePairCodeResponseDto } from "../dto";
import { IDevicePair } from "../types/pairing.types";

export interface IPairingDeviceService {
    generatePairingCode(dto: GeneratePairCodeRequestDto): Promise<GeneratePairCodeResponseDto>;
    connectWithPrimaryDevice(dto: ConnectWithPrimaryDeviceRequestDto): Promise<ConnectWithPrimaryDeviceResponseDto>;
    findByTrustedDeviceId(deviceId: string): Promise<IDevicePair | null>
}