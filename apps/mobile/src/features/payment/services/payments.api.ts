import { SendPaymentRequestDto, SendPaymentRequestResponseDto } from "@trustpe/types";
import { api } from "../../../shared/services/api/client";
import { ApiResponse } from "../../../types";

export const paymentApis = {
    async sendPaymentRequest(payload: SendPaymentRequestDto): Promise<SendPaymentRequestResponseDto> {
        const response = await api.post<ApiResponse<SendPaymentRequestResponseDto>>("/payments/send/request", payload);
        return response.data.data
    }

}