import { GeneratePairCodeRequestDto, GeneratePairCodeResponseDto } from "../dto";

export interface IPairingDeviceService {
    generatePairingCode(dto: GeneratePairCodeRequestDto): Promise<GeneratePairCodeResponseDto>;
}