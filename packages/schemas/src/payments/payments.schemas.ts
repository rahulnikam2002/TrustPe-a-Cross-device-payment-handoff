import z from "zod";

export const sendPaymentRequestValidationSchema = z.object({
    trustedDeviceId: z.string({
        error: "Trusted device ID is required",
    }),

    primaryDeviceId: z.string({
        error: "Primary device ID is required",
    }),


    merchantName: z.string().optional(),

    merchantUpiId: z.string({
        error: "Merchant UPI ID is required",
    }),

    amountPaise: z.number({
        error: "Amount is required",
    }).positive({
        error: "Amount must be greater than 0",
    }),

    note: z.string().optional(),
    category: z.string().optional(),
});