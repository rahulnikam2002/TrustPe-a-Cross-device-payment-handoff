export interface LoginUserDto {
    email: string;
    password: string;
}

export interface RegisterUserDto {
    userName: string;
    email: string;
    password: string;
}

export interface UserResponseDto {
    id: string;
    userName: string;
    email: string;
    fullName?: string;
    phoneNumber?: string;
    profilePicture?: string;
    accountType: "USER" | "ADMIN";
    isEmailVerified: boolean;
    isPhoneVerified: boolean;
    authToken: string;
}
