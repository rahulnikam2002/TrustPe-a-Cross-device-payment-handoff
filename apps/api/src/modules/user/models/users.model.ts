import mongoose, { Schema } from "mongoose";
import { AccountType, AuthProvider } from "../../../types";
import { IUser } from "../types/user.types";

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