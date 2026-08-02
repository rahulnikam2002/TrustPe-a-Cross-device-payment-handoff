import {
    ChangePasswordDto,
    CreateUserDto,
    LoginUserDto,
    UpdateUserDto,
    UserResponseDto,
} from "../dto";

export interface IUserService {
    createUser(dto: CreateUserDto): Promise<UserResponseDto>;

    loginUser(dto: LoginUserDto): Promise<UserResponseDto>;

    loginWithGoogle(googleToken: string): Promise<UserResponseDto>;

    findById(userId: string): Promise<UserResponseDto | null>;

    findByEmail(email: string): Promise<UserResponseDto | null>;

    updateUser(
        userId: string,
        dto: UpdateUserDto
    ): Promise<UserResponseDto | null>;

    changePassword(
        userId: string,
        dto: ChangePasswordDto
    ): Promise<void>;

    deleteUser(userId: string): Promise<void>;
}