import * as SecureStore from "expo-secure-store";

export class SecureStorage {
    static async setItem(key: string, value: string): Promise<void> {
        await SecureStore.setItemAsync(key, value);
    }

    static async getItem(key: string): Promise<string | null> {
        return await SecureStore.getItemAsync(key);
    }

    static async removeItem(key: string): Promise<void> {
        await SecureStore.deleteItemAsync(key);
    }

    static async getObject<T>(key: string): Promise<T | null> {
        const value = await SecureStore.getItemAsync(key);
        return value ? (JSON.parse(value) as T) : null;
    }

    static async setObject<T>(key: string, value: T): Promise<void> {
        await SecureStore.setItemAsync(key, JSON.stringify(value));
    }
}