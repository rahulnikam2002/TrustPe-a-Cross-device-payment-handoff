import { IUser } from "../types/user.types";

export interface IUserRepository {
    createUser(user: Partial<IUser>): Promise<IUser>;
    findById(userId: string): Promise<IUser | null>;
    findByEmail(email: string): Promise<IUser | null>;
    findByGoogleId(googleId: string): Promise<IUser | null>;
    updateUser(userId: string, updateData: Partial<IUser>): Promise<IUser | null>;
    deleteUser(userId: string): Promise<boolean>;
}