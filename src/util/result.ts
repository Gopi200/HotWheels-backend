/**
 * An interface of all functions that should be usable on the result type
 * @author Robin Walthuis
 */
interface ResultInterface<T> {
  /**
   * Returns a boolean of whether the result was a success or a failure
   * @author Robin Walthuis
   */
  is_ok(): boolean;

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
  unwrap(): T | never;

  /**
   * Returns the value on a success, returns a default value on a failure
   * @param defaultValue The default value to be returned if the Result were to be a failure
   * @author Robin Walthuis
   */
  unwrap_or(defaultValue: T): T;

  /**
   * Throws a generic error on a success, returns the error code and message on a failure
   * @author Robin Walthuis
   */
  get_err(): [number, string | undefined] | never;
}

/**
 * The class of a successful Result
 * @author Robin Walthuis
 */
export class Ok<T = undefined> implements ResultInterface<T> {
  private value: T;

  public constructor(value?: T) {
    this.value = value!;
  }

  public is_ok(): boolean {
    return true;
  }

  public expect(_message: string): T {
    return this.value;
  }

  public unwrap(): T {
    return this.value;
  }

  public unwrap_or(_defaultValue: T): T {
    return this.value;
  }

  public get_err(): never {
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

  public is_ok(): boolean {
    return false;
  }

  public expect(message: string): never {
    throw new Error(message);
  }

  public unwrap(): never {
    throw new Error("Tried to unwrap error value");
  }

  public unwrap_or(defaultValue: T): T {
    return defaultValue;
  }

  public get_err(): [number, string | undefined] {
    return [this.status, this.message];
  }
}

/**
 * A type used for error handling.
 * Can be either a success with a value or a failure with an error code and an optional message
 * @author Robin Walthuis
 */
export type Result<T = undefined> = Ok<T> | Err<T>;