import { api } from "../../../shared/services/api/client";
import { LoginUserDto, RegisterUserDto, UserResponseDto } from "@trustpe/types"
import { ApiResponse } from "../../../types";

export const authenticationApi = {
    async login(payload: LoginUserDto): Promise<UserResponseDto> {
        const response = await api.post<ApiResponse<UserResponseDto>>("/user/login", payload);
        return response.data.data;
    },


    async register(payload: RegisterUserDto): Promise<UserResponseDto> {
        const response = await api.post<ApiResponse<UserResponseDto>>("/user/register", payload);
        return response.data.data;
    }
}