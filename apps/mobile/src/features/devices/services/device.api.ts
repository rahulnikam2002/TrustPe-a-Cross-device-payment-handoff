import { ConnectWithPrimaryDeviceRequestDto, ConnectWithPrimaryDeviceResponseDto, GeneratePairCodeResponseDto, GeneratePairingCodeDto, GetPairedDeviceInfoResponseDto, RegisterDeviceDto, RegisterDeviceResponseDto } from "@trustpe/types";
import { api } from "../../../shared/services/api/client";
import { ApiResponse } from "../../../types";

export const deviceApi = {
    async registerDevice(payload: RegisterDeviceDto): Promise<RegisterDeviceResponseDto> {
        const response = await api.post<ApiResponse<RegisterDeviceResponseDto>>("/device/register", payload);
        return response.data.data;
    },

    async generatePairingCode(payload: GeneratePairingCodeDto): Promise<GeneratePairCodeResponseDto> {
        const response = await api.post<ApiResponse<GeneratePairCodeResponseDto>>("/pairing/generate/code", payload);
        return response.data.data;
    },

    async pairDevice(payload: ConnectWithPrimaryDeviceRequestDto): Promise<ConnectWithPrimaryDeviceResponseDto> {
        const response = await api.post<ApiResponse<ConnectWithPrimaryDeviceResponseDto>>("/pairing/connect", payload);
        return response.data.data;
    },

    async getPairedDeviceInformation(deviceId: string): Promise<GetPairedDeviceInfoResponseDto> {
        const response = await api.get<ApiResponse<GetPairedDeviceInfoResponseDto>>(`/device/paired/devices/${deviceId}`);
        return response.data.data
    }
};