/**
 * Checks whether a number is valid.
 * @param n The number to be validated.
 * @returns A boolean of whether the input number was valid.
 * @author Robin Walthuis
 */
function validateNumber(n: number): boolean {
	return typeof n === "number" && !Number.isNaN(n) && Number.isFinite(n);
}

/**
 * Checks whether a number is a valid integer.
 * @param n The number to be validated.
 * @returns A boolean of whether the input number was valid.
 * @author Robin Walthuis
 */
export function validateInteger(n: number): boolean {
	return validateNumber(n) && Number.isInteger(n);
}

/**
 * Checks whether a number is valid and positive.
 * @param n The number to be validated.
 * @returns A boolean of whether the input number was valid.
 * @author Robin Walthuis
 */
export function validatePositiveInteger(n: number): boolean {
	return validateInteger(n) && n >= 0;
}

/**
 * Checks whether a string is actually a proper string.
 * @param s The string to be validated.
 * @returns A boolean of whether the string was valid
 * @author Robin Walthuis
 */
function validateString(s: string): boolean {
	return typeof s === "string";
}

/**
 * Checks whether a string is actually a proper non-empty string.
 * @param s The string to be validated.
 * @returns A boolean of whether the string was valid
 * @author Robin Walthuis
 */
export function validateNonEmptyString(s: string): boolean {
	return validateString(s) && s.trim() !== "";
}

/**
 * Checks whether a boolean is actually a proper boolean.
 * @param b The boolean to be validated.
 * @returns A boolean of whether the boolean was valid
 * @author Robin Walthuis
 */
export function validateBoolean(b: boolean): boolean {
	return typeof b === "boolean";
}
