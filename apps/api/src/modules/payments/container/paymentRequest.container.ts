import { deviceService } from "../../device/container";
import { pairingService } from "../../pairing/container";
import { PaymentRequestController } from "../controller/paymentRequest.controller";
import { PaymentRequest } from "../models/paymentRequest.model";
import { PaymentRequestRepository } from "../repositories";
import { PaymentRequestService } from "../services/paymentRequest.service";

const paymentRequestRepository = new PaymentRequestRepository(PaymentRequest)

const paymentRequestService = new PaymentRequestService(paymentRequestRepository, deviceService, pairingService);

const paymentRequestController = new PaymentRequestController(paymentRequestService);

export { paymentRequestRepository, paymentRequestService, paymentRequestController }