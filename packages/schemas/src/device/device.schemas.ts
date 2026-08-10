import z from "zod";
import { DevicePairRelationship } from "@trustpe/types";

export const generatePairinCode = z.object({
    deviceId: z.string().min(5, { message: "Device ID is required" }),
});

export const connectWithPrimaryDevice = z.object({
    paymentDeviceId: z.string().min(5, { message: "Payment Device ID is required" }),
    relationship: z.nativeEnum(DevicePairRelationship, { message: "Relationship must be either 'CHILD' or 'PARENT'" }),
    pairCode: z.string().min(6, { message: "Pairing code must be at least 6 characters long" }),
})