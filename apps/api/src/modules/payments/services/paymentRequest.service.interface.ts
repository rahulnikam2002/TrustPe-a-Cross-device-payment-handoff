import { SendPaymentRequestDto, SendPaymentRequestResponseDto } from "../dto/paymentRequest.dto";

export interface IPaymentRequestService {
    sendPaymentRequest(dto: SendPaymentRequestDto): Promise<SendPaymentRequestResponseDto>
}