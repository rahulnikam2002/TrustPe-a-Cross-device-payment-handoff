import { ERROR_MESSAGES } from "@trustpe/constants";
import { BadRequestError, ConflictError, NotFoundError } from "../../../errors";
import { hash, compare } from "bcryptjs";
import { ChangePasswordDto, CreateUserDto, LoginUserDto, UpdateUserDto, UserResponseDto } from "../dto";
import { IUserRepository } from "../repositories";
import { IUserService } from "./user.service.interface";
import { IUser } from "../types/user.types";
import { AccountType, AuthProvider } from "../../../types";
import { userRepository } from "../container";
import { logger } from "../../../config/logger";
import { auth, OAuth2Client } from "google-auth-library";
import { sign, SignOptions } from "jsonwebtoken";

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

            if (!createdUser) {
                logger.error(`Failed to create user with email ${dto.email}.`);
                throw new Error(ERROR_MESSAGES.INTERNAL_SERVER_ERROR);
            }

            const token = this.getJwtTokenForUser(createdUser);

            return this.mapToUserResponseDto({ ...createdUser, authToken: token });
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

            const tokenPayload = {
                email: user.email,
                accountType: user.accountType,
            }

            const token = this.getJwtTokenForUser(user);

            return this.mapToUserResponseDto({ ...user, authToken: token });
        }
        catch (error) {
            throw error;
        }
    }

    async loginWithGoogle(googleToken: string): Promise<UserResponseDto> {
        try {
            let ticket;
            try {
                ticket = await this.googleClient.verifyIdToken({
                    idToken: googleToken,
                    audience: process.env.GOOGLE_CLIENT_ID,
                })
            } catch (verifyError) {
                logger.error({ err: verifyError }, "Invalid Google token.");
                throw new BadRequestError(ERROR_MESSAGES.INVALID_GOOGLE_TOKEN);
            }

            logger.info("Google token verified successfully.");

            const payload = ticket.getPayload();
            if (!payload) {
                logger.error("Google token payload is empty.");
                throw new NotFoundError(ERROR_MESSAGES.USER_NOT_FOUND);
            }

            logger.info(`Google token payload: ${JSON.stringify(payload)}`);
            const findUserByGoogleId = await this.userRepository.findByGoogleId(payload.sub);

            if (!findUserByGoogleId) {
                logger.info(`No user found with Google ID: ${payload.sub}. Creating a new user.`);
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

                const token = this.getJwtTokenForUser(createdUser);
                return this.mapToUserResponseDto({ ...createdUser, authToken: token });
            }

            logger.info(`User found with Google ID: ${payload.sub}`);

            const token = this.getJwtTokenForUser(findUserByGoogleId)
            return this.mapToUserResponseDto({ ...findUserByGoogleId, authToken: token });
        }
        catch (error) {
            logger.error(`Error during Google login: ${error}`);
            throw error;
        }
    }

    getJwtTokenForUser(user: IUser): string {
        const tokenPayload = {
            email: user.email,
            accountType: user.accountType,
        }

        const jwtToken = sign(
            tokenPayload,
            process.env.JWT_SECRET!,
            {
                expiresIn: (process.env.JWT_EXPIRES_IN ?? "30d") as SignOptions["expiresIn"],
            })
        return jwtToken;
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
            fullName: user.fullName,
            phoneNumber: user.phoneNumber,
            profilePicture: user.profilePicture,
            accountType: user.accountType,
            isEmailVerified: user.isEmailVerified,
            isPhoneVerified: user.isPhoneVerified,
            authToken: user.authToken
        };
    }
}