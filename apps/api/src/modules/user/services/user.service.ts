import { ERROR_MESSAGES } from "@trustpe/constants";
import { ConflictError, NotFoundError } from "../../../errors";
import { hash, compare } from "bcryptjs";
import { ChangePasswordDto, CreateUserDto, LoginUserDto, UpdateUserDto, UserResponseDto } from "../dto";
import { IUserRepository } from "../repositories";
import { IUserService } from "./user.service.interface";
import { IUser } from "../types/user.types";
import { AccountType, AuthProvider } from "../../../types";
import { userRepository } from "../container";
import { logger } from "../../../config/logger";
import { OAuth2Client } from "google-auth-library";

export class UserService implements IUserService {
    constructor(
        private readonly userRepository: IUserRepository,
        private readonly googleClient: OAuth2Client
    ) { }

    async createUser(dto: CreateUserDto): Promise<UserResponseDto> {
        try {
            const checkExisitingUser = await this.userRepository.findByEmail(dto.email);
            if (checkExisitingUser) {
                throw new ConflictError(`User with email ${dto.email} already exists.`);
            }

            const hashedPassword = await hash(dto.password, 10);

            const newUser: IUser = {
                username: dto.userName,
                email: dto.email,
                passwordHash: hashedPassword,
                googleId: null,
                authProvider: AuthProvider.EMAIL,
                phoneNumber: null,
                fullName: dto.fullName || null,
                profilePicture: dto.profilePicture || null,
                accountType: AccountType.USER,
                isActive: true,
                isEmailVerified: false,
                isPhoneVerified: false,
                createdAt: new Date(),
                updatedAt: new Date(),
            }

            const createdUser = await this.userRepository.createUser(newUser);
            return this.mapToUserResponseDto(createdUser);
        }
        catch (error) {
            throw error;
        }
    }

    async loginUser(dto: LoginUserDto): Promise<UserResponseDto> {
        try {
            const user = await userRepository.findByEmail(dto.email);
            if (!user) {
                logger.error(`User with email ${dto.email} not found.`);
                throw new NotFoundError(ERROR_MESSAGES.USER_NOT_FOUND);
            }

            const { passwordHash } = user;
            if (!passwordHash) {
                logger.error(`User with email ${dto.email} does not have a password set.`);
                throw new NotFoundError(ERROR_MESSAGES.USER_NOT_FOUND);
            }

            const isPasswordValid = await compare(dto.password, passwordHash);
            logger.info(`Password validation for user ${dto.email}: ${isPasswordValid}`);

            if (!isPasswordValid) {
                logger.error(`Invalid data for user ${dto.email}.`);
                throw new NotFoundError(ERROR_MESSAGES.INVALID_PASSWORD);
            }

            logger.info(`User ${dto.email} logged in successfully.`);
            return this.mapToUserResponseDto(user);
        }
        catch (error) {
            throw error;
        }
    }

    async loginWithGoogle(googleToken: string): Promise<UserResponseDto> {
        try {
            const ticket = await this.googleClient.verifyIdToken({
                idToken: googleToken,
                audience: process.env.GOOGLE_CLIENT_ID,
            })

            const payload = ticket.getPayload();
            if (!payload) {
                logger.error("Google token payload is empty.");
                throw new NotFoundError(ERROR_MESSAGES.USER_NOT_FOUND);
            }

            const findUserByGoogleId = await this.userRepository.findByGoogleId(payload.sub);

            if (!findUserByGoogleId) {
                const newUser: IUser = {
                    username: payload.email?.split('@')[0] || `GoogleUser@_${Date.now()}_${googleToken.slice(0, 5)}`,
                    accountType: AccountType.USER,
                    email: payload.email,
                    authProvider: AuthProvider.GOOGLE,
                    googleId: payload.sub,
                    fullName: payload.name || null,
                    profilePicture: payload.picture || null,
                    passwordHash: null,
                    phoneNumber: null,
                    isActive: true,
                    isEmailVerified: payload.email_verified || false,
                    isPhoneVerified: false,
                    createdAt: new Date(),
                    updatedAt: new Date(),
                }

                const createdUser = await this.userRepository.createUser(newUser);
                logger.info(`New user created with Google ID: ${payload.sub}`);
                return this.mapToUserResponseDto(createdUser);
            }

            logger.info(`User found with Google ID: ${payload.sub}`);
            return this.mapToUserResponseDto(findUserByGoogleId);
        }
        catch (error) {
            throw error;
        }
    }

    async findByEmail(email: string): Promise<UserResponseDto | null> {
        throw new Error("Method not implemented.");
    }

    async findById(userId: string): Promise<UserResponseDto | null> {
        throw new Error("Method not implemented.");
    }

    async updateUser(userId: string, dto: UpdateUserDto): Promise<UserResponseDto | null> {
        throw new Error("Method not implemented.");
    }

    async changePassword(userId: string, dto: ChangePasswordDto): Promise<void> {
        throw new Error("Method not implemented.");
    }

    async deleteUser(userId: string): Promise<void> {
        throw new Error("Method not implemented.");
    }

    private mapToUserResponseDto(user: any): UserResponseDto {
        return {
            id: user._id,
            userName: user.username,
            email: user.email,
            accountType: user.accountType,
            isEmailVerified: user.isEmailVerified,
            isPhoneVerified: user.isPhoneVerified,
        };
    }
}