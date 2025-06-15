/**
 * An interface of all functions that should be usable on the result type
 * @author Robin Walthuis
 */
interface ResultInterface<T> {
	/**
	 * Returns a boolean of whether the result was a success or a failure
	 * @author Robin Walthuis
	 */
	isOk(): this is Ok<T>;

	/**
	 * Returns the value on a success, throws an error with a specified message on a failure
	 * @param message The error message if the Result were to be a failure
	 * @author Robin Walthuis
	 */
	expect(message: string): T | never;

	/**
	 * Returns the value on a success, throws a generic error on a failure
	 * @author Robin Walthuis
	 */
	unwrap(): [number, T] | never;

	/**
	 * Returns the value on a success, returns a default value on a failure
	 * @param defaultValue The default value to be returned if the Result were to be a failure
	 * @author Robin Walthuis
	 */
	unwrapOr(defaultValue: T): T;

	/**
	 * Throws a generic error on a success, returns the error code and message on a failure
	 * @author Robin Walthuis
	 */
	getErr(): [number, string | undefined] | never;
}

/**
 * The class of a successful Result
 * @author Robin Walthuis
 */
export class Ok<T = undefined> implements ResultInterface<T> {
	private status: number;
	private value: T;

	public constructor(status: number, ...value: T extends undefined ? [] : [T]) {
		this.status = status;
		this.value = value[0]!;
	}

	/**
	 * Returns whether the result is ok.
	 * @returns Always true
	 * @author Robin Walthuis
	 */
	public isOk(): this is Ok<T> {
		return true;
	}

	/**
	 * Returns the value on a success, throws an error with a specified message on a failure.
	 * @param _message The error message if the Result were to be a failure
	 * @returns The value contained within the Ok
	 * @author Robin Walthuis
	 */
	public expect(_message: string): T {
		return this.value;
	}

	/**
	 * Returns the value on a success, throws a generic error on a failure.
	 * @returns The value contained within the Ok
	 * @author Robin Walthuis
	 */
	public unwrap(): [number, T] {
		return [this.status, this.value];
	}

	/**
	 * Returns the value on a success, returns a default value on a failure.
	 * @param _defaultValue The default value to be returned if the Result were to be a failure
	 * @returns The value contained within the Ok
	 * @author Robin Walthuis
	 */
	public unwrapOr(_defaultValue: T): T {
		return this.value;
	}

	/**
	 * Throws a generic error on a success, returns the error code and message on a failure.
	 * @author Robin Walthuis
	 */
	public getErr(): never {
		throw new Error("Tried to get error on Ok value");
	}
}

/**
 * The class of an unsuccessful Result
 * @author Robin Walthuis
 */
export class Err<T> implements ResultInterface<T> {
	private status: number;
	private message: string | undefined;

	public constructor(status: number, message?: string) {
		this.status = status;
		this.message = message;
	}

	/**
	 * Returns whether the result is ok.
	 * @returns Always false
	 * @author Robin Walthuis
	 */
	public isOk(): this is Ok<T> {
		return false;
	}

	/**
	 * Returns the value on a success, throws an error with a specified message on a failure.
	 * @param message The error message if the Result were to be a failure
	 * @author Robin Walthuis
	 */
	public expect(message: string): never {
		throw new Error(message);
	}

	/**
	 * Returns the value on a success, throws a generic error on a failure.
	 * @author Robin Walthuis
	 */
	public unwrap(): never {
		throw new Error("Tried to unwrap error value");
	}

	/**
	 * Returns the value on a success, returns a default value on a failure.
	 * @param defaultValue The default value to be returned if the Result were to be a failure
	 * @returns The value passed as a default
	 * @author Robin Walthuis
	 */
	public unwrapOr(defaultValue: T): T {
		return defaultValue;
	}

	/**
	 * Throws a generic error on a success, returns the error code and message on a failure.
	 * @returns The error code and the error message
	 * @author Robin Walthuis
	 */
	public getErr(): [number, string | undefined] {
		return [this.status, this.message];
	}
}

/**
 * A type used for error handling.
 * Can be either a success with a value or a failure with an error code and an optional message
 * @author Robin Walthuis
 */
export type Result<T = undefined> = Ok<T> | Err<T>;
