import crypto from "node:crypto";

const PAIRING_CODE_LENGTH = 6;
const PAIRING_CODE_MIN = 100000;
const PAIRING_CODE_MAX = 1000000;

/**
 * Generates a random 6-digit pairing code.
 * The code is generated using a cryptographically secure random number generator.
 * @returns - A string representing the 6-digit pairing code.
 */
export const generatePairingCode = (): string => {
    const number = crypto.randomInt(PAIRING_CODE_MIN, PAIRING_CODE_MAX);
    const code = number.toString().padStart(PAIRING_CODE_LENGTH, "0");
    return code;
}

/**
 * Hashes the provided pairing code using SHA-256.
 * @param pairingCode - The pairing code to be hashed.
 * @returns - A string representing the hashed pairing code in hexadecimal format.
 */
export const hashPairingCode = (pairingCode: string): string => {
    return crypto.createHash("sha256").update(pairingCode).digest("hex");
}

/**
 * Verifies if the provided pairing code matches the stored hash.
 * This function uses a timing-safe comparison to prevent timing attacks.
 * @param inputCode - The pairing code input by the user.
 * @param storedHash - The hashed pairing code stored in the database.
 * @returns - A boolean indicating whether the input code matches the stored hash.
 */
export const verifyPairingCode = (inputCode: string, storedHash: string): boolean => {
    const hash = hashPairingCode(inputCode);
    return crypto.timingSafeEqual(Buffer.from(hash), Buffer.from(storedHash));
}