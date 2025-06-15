import { Response } from "express";
import { Service } from "../service/superservice";
import { Err, Result } from "../util/result";
import { BusinessModel, JsonifyOptions } from "../model/businessmodel";

type recursiveArrayType<T> = T | recursiveArrayType<T>[];

export abstract class Controller<T extends Service = Service> {
	public constructor(protected service: T) {}

	/**
	 * Unwraps an error and sends it to the client.
	 * @param result The result to be unwrapped.
	 * @param res The express response object.
	 * @author Robin Walthuis
	 */
	protected sendErrorResponse(result: Err<unknown>, res: Response): void {
		const [status, message] = result.getErr();
		res.status(status).json(message);
	}

	/**
	 * Flexibly sends a response to the client based on a result. If the result contains business models they will be jsonified with the specified JsonifyOptions.
	 * @param result The result containing the data to be sent to the client.
	 * @param res The express Response object.
	 * @param options The JsonifyOptions used for jsonifying business models inside the result.
	 * @author Robin Walthuis
	 */
	protected sendFullResponse(result: Result<unknown>, res: Response, options?: JsonifyOptions): void {
		if (result.isOk()) {
			const [status, body] = result.unwrap();
			const finalBody: unknown = this.recursiveBusinessModelJsonifier(body, options);
			res.status(status).json(finalBody);
		} else {
			this.sendErrorResponse(result, res);
		}
	}

	/**
	 * Recursively jsonifies all business models within the supplied value using the given JsonifyOptions.
	 * @param val The value to be processed.
	 * @param options The JsonifyOptions used for jsonifying business models inside the val.
	 * @returns The value with all contained business models jsonified.
	 * @author Robin Walthuis
	 */
	private recursiveBusinessModelJsonifier<T>(val: T, options?: JsonifyOptions): T | Record<string, unknown> | recursiveArrayType<T> {
		if (Array.isArray(val)) {
			return val.map((innerval) => {
				return this.recursiveBusinessModelJsonifier(innerval, options);
			});
		} else if (val instanceof BusinessModel) {
			return val.jsonify(options);
		} else {
			return val;
		}
	}
}
