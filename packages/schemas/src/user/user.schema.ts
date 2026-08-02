import z from "zod";

export const CreateUserSchema = z.object({
    userName: z.string().min(3).max(30),
    email: z.email(),
    password: z.string().min(8),
    fullName: z.string().optional(),
    phoneNumber: z.string().optional(),
    profilePicture: z.string().url().optional(),
});

export const LoginUserSchema = z.object({
    email: z.string().email(),
    password: z.string().min(8),
})

export const GoogleLoginSchema = z.object({
    googleToken: z.string(),
});

export type CreateUserDto = z.infer<typeof CreateUserSchema>;
