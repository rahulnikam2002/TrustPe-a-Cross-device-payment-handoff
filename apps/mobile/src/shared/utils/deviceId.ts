const randomHex = (length: number): string => {
    let output = '';
    for (let i = 0; i < length; i += 1) {
        output += Math.floor(Math.random() * 16).toString(16);
    }
    return output;
};

/**
 * Generates an RFC4122-ish v4 UUID without pulling in a native crypto dependency.
 * Used only as a stable client-side device identifier, not for cryptographic purposes.
 */
export const generateDeviceId = (): string => {
    return `${randomHex(8)}-${randomHex(4)}-4${randomHex(3)}-${(8 + Math.floor(Math.random() * 4)).toString(16)}${randomHex(3)}-${randomHex(12)}`;
};
