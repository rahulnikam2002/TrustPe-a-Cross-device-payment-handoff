import { AccountType } from "../../../types";

/**
 * Request DTOs
 */

export interface CreateUserDto {
    userName: string;
    email: string;
    password: string;
    fullName?: string;
    phoneNumber?: string;
    profilePicture?: string;
}

export interface UpdateUserDto {
    userName?: string;
    email?: string;
    fullName?: string;
    phoneNumber?: string;
    profilePicture?: string;
}

export interface ChangePasswordDto {
    currentPassword: string;
    newPassword: string;
}

export interface LoginUserDto {
    email: string;
    password: string;
}

export interface LoginWithGoogleDto {
    googleToken: string;
}

/**
 * Response DTOs
 */

export interface UserResponseDto {
    id: string;
    userName: string;
    email: string;
    fullName?: string;
    phoneNumber?: string;
    profilePicture?: string;
    accountType: AccountType;
    isEmailVerified: boolean;
    isPhoneVerified: boolean;
    authToken: string;
}
