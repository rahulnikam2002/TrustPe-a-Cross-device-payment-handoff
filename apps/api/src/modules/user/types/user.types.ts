import { AccountType, AuthProvider } from "../../../types";

export interface IUser {
    username: string;
    email: string | null | undefined;
    passwordHash: string | null;
    googleId: string | null;
    authProvider: AuthProvider;
    phoneNumber: string | null;
    fullName: string | null;
    profilePicture: string | null;
    accountType: AccountType;
    isActive: boolean;
    isEmailVerified: boolean;
    isPhoneVerified: boolean;
    createdAt: Date;
    updatedAt: Date;
}