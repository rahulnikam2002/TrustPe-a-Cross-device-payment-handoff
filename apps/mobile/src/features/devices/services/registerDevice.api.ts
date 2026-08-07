import { RegisterDeviceDto, RegisterDeviceResponseDto } from "@trustpe/types";
import { api } from "../../../shared/services/api/client";
import { ApiResponse } from "../../../types";

export const registerDeviceApi = {
    async registerDevice(payload: RegisterDeviceDto): Promise<RegisterDeviceResponseDto> {
        const response = await api.post<ApiResponse<RegisterDeviceResponseDto>>("/device/register", payload);
        return response.data.data;
    },
};