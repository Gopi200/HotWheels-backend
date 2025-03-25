/**
 * draai `npm i`
 * 
 * 1. Voeg jouw code toe tussen YOUR CODE STARTS HERE en YOUR CODE ENDS HERE
 * 2. na iedere stap kun je `npm test` draaien om te kijken of de
 *    geimplementeerde functies slagen (dat hoef je niet te doen na de import
 *    opdracht)
 * 3. Beantwoord voor jezelf de QUESTIONS
 */

import { randomBytes, scrypt } from "crypto";
//Documentatie: https://nodejs.org/api/crypto.html#cryptorandombytessize-callback
//Documentatie: https://nodejs.org/api/crypto.html#cryptoscryptpassword-salt-keylen-options-callback

import { promisify } from "util";
//Documentatie: https://nodejs.org/api/util.html#utilpromisifyoriginal

import * as argon2 from "argon2";
//Documentatie: https://www.npmjs.com/package//argon2
//Documentatie: https://github.com/ranisalt/node-argon2

const scryptPromisified = promisify(scrypt);

export async function hashWithArgon(password: string): Promise<string | null> {
    let hash: string | null = null;
    hash = await argon2.hash(password);
    return hash;
}

export async function verifyPasswordWithArgon(
    hash: string,
    password: string
): Promise<boolean | null> {
    let isValidPassword: boolean | null = null;
    isValidPassword = await argon2.verify(hash, password);
    return isValidPassword;
}

export function generateRandomString() {
    // math.random() gebruikt een timestamp om de waarden te genereren. Als je
    // weet wanneer de string ongeveer genereeert is, kun je hashes gaan genereren
    // rond deze timestamp. nodejs biedt andere functies aan om betere random
    // getallen te genereren.
    let cryptographicallyStrongRandomString: string = '';
    // gebruikt crypto.randomBytes() en converteer naar een hex-string. Speel met
    // het argument totdat de test slaagt.
    cryptographicallyStrongRandomString = randomBytes(16).toString("hex");
    return cryptographicallyStrongRandomString;
}

// Nu kun je met argon2 veilig hashes genereren en je kunt random strings
// genereren. De volgende opdracht is optioneel en geeft je meer inzicht hoe het
// werkt als je dit from scratch moet doen.

export async function hashPassword(password: string): Promise<string> {
    let salt: string = '';
    let hashBuffer: Buffer;
    let hash: string;
    let saltWithHash = '';

    // hash het password en geeft <salt>:<hash> terug

    salt = generateRandomString();
    hashBuffer = await scryptPromisified(password, salt, 64) as Buffer;
    hash = hashBuffer.toString("hex");
    saltWithHash = salt + ":" + hash;
    return saltWithHash;
}

export async function verifyPassword(
    saltWithHash: string,
    passwordToVerify: string
): Promise<boolean> {
    let isValidPassword = null;
    let [salt, hash] = saltWithHash.split(":");
    let hashBuffer = await scryptPromisified(passwordToVerify, salt, 64) as Buffer;
    isValidPassword = hash == hashBuffer.toString("hex");
    return isValidPassword as unknown as boolean;
}
