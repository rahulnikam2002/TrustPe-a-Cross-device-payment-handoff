import z from "zod";

export const generatePairinCode = z.object({
    deviceId: z.string().min(5, { message: "Device ID is required" }),
});