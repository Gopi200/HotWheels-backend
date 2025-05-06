import { BinaryLike, randomBytes, scrypt } from "crypto";
//Documentation: https://nodejs.org/api/crypto.html#cryptorandombytessize-callback
//Documentation: https://nodejs.org/api/crypto.html#cryptoscryptpassword-salt-keylen-options-callback

import { promisify } from "util";
//Documentation: https://nodejs.org/api/util.html#utilpromisifyoriginal

import * as argon2 from "argon2";
//Documentation: https://www.npmjs.com/package//argon2
//Documentation: https://github.com/ranisalt/node-argon2

const scryptPromisified: (arg1: BinaryLike, arg2: BinaryLike, arg3: number) => Promise<Buffer> = promisify(scrypt);

/**
 * Generates a hash using argon.
 * @param password The string to be hashed (usually a password)
 * @returns The password as an argon hash
 * @author Martijn Thorig
 * @author Robin Walthuis
 */
export async function hashWithArgon(password: string): Promise<string | null> {
    let hash: string | null = null;
    hash = await argon2.hash(password);
    return hash;
}

/**
 * Verifies a whether a password matches the given hash.
 * @param hash The hash to check the password against
 * @param password The password to check against a hash
 * @returns Whether the password matched or not
 * @author Martijn Thorig
 * @author Robin Walthuis
 */
export async function verifyPasswordWithArgon(hash: string, password: string): Promise<boolean | null> {
    let isValidPassword: boolean | null = null;
    isValidPassword = await argon2.verify(hash, password);
    return isValidPassword;
}

/**
 * Generates a cryptographically strong string.
 * @returns a cryptographically strong string
 * @author Martijn Thorig
 * @author Robin Walthuis
 */
export function generateRandomString(): string {
    // math.random() gebruikt een timestamp om de waarden te genereren. Als je
    // weet wanneer de string ongeveer genereeert is, kun je hashes gaan genereren
    // rond deze timestamp. nodejs biedt andere functies aan om betere random
    // getallen te genereren.
    let cryptographicallyStrongRandomString: string = "";
    // gebruikt crypto.randomBytes() en converteer naar een hex-string. Speel met
    // het argument totdat de test slaagt.
    cryptographicallyStrongRandomString = randomBytes(16).toString("hex");
    return cryptographicallyStrongRandomString;
}

// Nu kun je met argon2 veilig hashes genereren en je kunt random strings
// genereren. De volgende opdracht is optioneel en geeft je meer inzicht hoe het
// werkt als je dit from scratch moet doen.

/**
 * Generates a hash using crypto.
 * @param password The string to be hashed (usually a password)
 * @returns The password hash and a salt formatted as salt:hash
 * @author Martijn Thorig
 * @author Robin Walthuis
 */
export async function hashPassword(password: string): Promise<string> {
    let salt: string = "";
    let saltWithHash: string = "";

    // hash het password en geeft <salt>:<hash> terug

    salt = generateRandomString();
    const hashBuffer: Buffer = await scryptPromisified(password, salt, 64);
    const hash: string = hashBuffer.toString("hex");
    saltWithHash = salt + ":" + hash;
    return saltWithHash;
}

/**
 * Rehashes a string and compares it with a given hash and verifies whether they match.
 * @param saltWithHash A hash and salt formatted as salt:hash
 * @param passwordToVerify The string to be compared to the hash
 * @returns Whether the password and hash match
 * @author Martijn Thorig
 * @author Robin Walthuis
 */
export async function verifyPassword(saltWithHash: string, passwordToVerify: string): Promise<boolean> {
    const [salt, hash] = saltWithHash.split(":");
    const hashBuffer: Buffer = await scryptPromisified(passwordToVerify, salt, 64);
    return hash == hashBuffer.toString("hex");
}
