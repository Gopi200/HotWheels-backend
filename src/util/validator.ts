export class Validator {
    /**
     * Checks whether a number is valid.
     * @param n The number to be validated.
     * @returns A boolean of whether the input number was valid.
     * @author Robin Walthuis
     */
    public static validateNumber(n: number): boolean {
        return !Number.isNaN(n) && Number.isFinite(n) && Number.isInteger(n);
    }
}