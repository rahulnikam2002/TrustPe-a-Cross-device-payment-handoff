import {
    OpenAPIRegistry,
    OpenApiGeneratorV3,
} from "@asteasolutions/zod-to-openapi";
import type { OpenAPIObject } from "openapi3-ts/oas30";
import { z } from "zod";
import { CreateUserSchema, LoginUserSchema } from "@trustpe/schemas";

export const registry = new OpenAPIRegistry();

const apiResponseSchema = (dataSchema: z.ZodTypeAny = z.any()) =>
    z.object({
        success: z.boolean(),
        message: z.string(),
        data: dataSchema.optional(),
    });

registry.registerPath({
    method: "post",
    path: "/user/register",
    tags: ["User"],
    request: {
        body: {
            content: { "application/json": { schema: CreateUserSchema } },
        },
    },
    responses: {
        201: {
            description: "User registered successfully",
            content: { "application/json": { schema: apiResponseSchema() } },
        },
    },
});

registry.registerPath({
    method: "post",
    path: "/user/login",
    tags: ["User"],
    request: {
        body: {
            content: { "application/json": { schema: LoginUserSchema } },
        },
    },
    responses: {
        200: {
            description: "User logged in successfully",
            content: { "application/json": { schema: apiResponseSchema() } },
        },
    },
});

registry.registerPath({
    method: "post",
    path: "/user/auth/google",
    tags: ["User"],
    request: {
        body: {
            content: {
                "application/json": {
                    schema: z.object({ googleToken: z.string() }),
                },
            },
        },
    },
    responses: {
        200: {
            description: "User logged in successfully with Google",
            content: { "application/json": { schema: apiResponseSchema() } },
        },
    },
});

registry.registerPath({
    method: "post",
    path: "/device/pair/generate",
    tags: ["Device"],
    request: {
        body: {
            content: {
                "application/json": {
                    schema: z.object({ deviceId: z.string() }),
                },
            },
        },
    },
    responses: {
        200: {
            description: "Pairing code generated successfully",
            content: {
                "application/json": {
                    schema: z.object({ pairingCode: z.string() }),
                },
            },
        },
        400: {
            description: "deviceId is required",
        },
    },
});

export function createOpenApiDocument(): OpenAPIObject {
    const generator = new OpenApiGeneratorV3(registry.definitions);

    return generator.generateDocument({
        openapi: "3.0.3",
        info: {
            title: "TrustPe API",
            version: "1.0.0",
            description: "Cross Device Payment Handoff API",
        },
        servers: [
            {
                url: "http://localhost:3000/v1",
            },
        ],
    });
}

export const openApiDocument: OpenAPIObject = createOpenApiDocument();