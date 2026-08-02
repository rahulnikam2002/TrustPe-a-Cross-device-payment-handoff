import mongoose, { Document, Schema } from "mongoose";
import { AccountType, AuthProvider } from "../types";


export interface IUser {
    username: string;
    email: string;
    passwordHash: string | null;
    googleId: string;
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

const UserSchema = new Schema<IUser>({
    username: {
        type: String,
        required: true,
        unique: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    passwordHash: {
        type: String,
        default: null,
    },
    googleId: {
        type: String,
        default: null,
    },
    authProvider: {
        type: String,
        enum: Object.values(AuthProvider),
        default: AuthProvider.EMAIL
    },
    phoneNumber: {
        type: String,
        default: null,
    },
    fullName: {
        type: String,
        default: null,
    },
    profilePicture: {
        type: String,
        default: null,
    },
    accountType: {
        type: String,
        enum: Object.values(AccountType),
        default: AccountType.USER,
    },
    isActive: {
        type: Boolean,
        default: true,
    },
    isEmailVerified: {
        type: Boolean,
        default: false,
    },
    isPhoneVerified: {
        type: Boolean,
        default: false,
    },
}, {
    timestamps: true
})

export const UserModel = mongoose.model<IUser>(
    "User",
    UserSchema
)