import { ConnectWithPrimaryDeviceRequestDto, ConnectWithPrimaryDeviceResponseDto, GeneratePairCodeRequestDto, GeneratePairCodeResponseDto } from "../dto";

export interface IPairingDeviceService {
    generatePairingCode(dto: GeneratePairCodeRequestDto): Promise<GeneratePairCodeResponseDto>;
    connectWithPrimaryDevice(dto: ConnectWithPrimaryDeviceRequestDto): Promise<ConnectWithPrimaryDeviceResponseDto>;
}