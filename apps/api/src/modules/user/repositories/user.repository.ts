import { Model } from "mongoose";
import { IUserRepository } from "./user.repository.interface";
import { IUser } from "../types/user.types";

export class UserRepository implements IUserRepository {
    constructor(
        private readonly userModel: Model<IUser>
    ) { }

    async createUser(user: Partial<IUser>): Promise<IUser> {
        const createdUser = await this.userModel.create(user);
        return createdUser.toObject();
    }

    async findById(userId: string): Promise<IUser | null> {
        return await this.userModel.findById(userId).lean().exec();
    }

    async findByEmail(email: string): Promise<IUser | null> {
        return await this.userModel.findOne({ email }).lean().exec();
    }

    async findByGoogleId(googleId: string): Promise<IUser | null> {
        return await this.userModel.findOne({ googleId }).lean().exec();
    }

    async updateUser(userId: string, updateData: Partial<IUser>): Promise<IUser | null> {
        return await this.userModel.findByIdAndUpdate(userId, updateData, { new: true }).lean().exec();
    }

    async deleteUser(userId: string): Promise<boolean> {
        return await this.userModel.findByIdAndDelete(userId).lean().exec() !== null;
    }
}