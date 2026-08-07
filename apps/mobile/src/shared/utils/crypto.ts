import * as Crypto from "expo-crypto";

/**
 * This function generates a SHA256 hash of the provided data using the Expo Crypto library.
 * It is an asynchronous function that returns a Promise resolving to the hash string.
 * @param data 
 * @returns 
 */
export const generateCryptoHash = async (data: string): Promise<string> => {
    return await Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA256, data)
}
