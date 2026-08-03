import { RegisterDeviceRequestDto, RegisterDeviceResponseDto } from "../dto";

export interface IDeviceService {
    registerDevice(dto: RegisterDeviceRequestDto): Promise<RegisterDeviceResponseDto>;
}