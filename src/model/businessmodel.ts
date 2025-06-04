export interface JsonifyOptions {
	include?: (string | [string, string])[];
	exclude?: string[];
}

export abstract class BusinessModel {
	public constructor() {}

	/**
	 * Removes the leading underscore from a string if it exists.
	 * @param s The string to have its leading underscore removed.
	 * @returns The input string without its leading underscore.
	 * @author Robin Walthuis
	 */
	private removeLeadingUnderscore(s: string): string {
		if (s.startsWith("_")) {
			s = s.slice(1);
		}

		return s;
	}

	/**
	 * Returns keys of this business model with specified included or excluded keys.
	 * @param options Object determining which keys to include or exclude. Default includes all.
	 * @param options.include An array of keys to include. If a string tuple is input instead of a string the key in the first entry will be renamed to the second entry. Otherwise, only the leading underscore will be removed. If left undefined, all keys will be included.
	 * @param options.exclude An array of keys to exclude. Leading underscores are removed.
	 * @returns A TripResponseData object of this trip.
	 * @author Robin Walthuis
	 */
	public jsonify(options?: JsonifyOptions): Record<string, unknown> {
		const keys: string[] = Object.keys(this);
		const resultValue: Record<string, unknown> = {};

		if (options && options.include) {
			for (let i: number = 0; i < options.include.length; i++) {
				if (Array.isArray(options.include[i])) {
					resultValue[options.include[i][1]] = this[options.include[i][0] as keyof this];
				} else {
					resultValue[this.removeLeadingUnderscore(options.include[i] as string)] = this[options.include[i] as keyof this];
				}
			}
		} else {
			keys.forEach((val) => {
				resultValue[this.removeLeadingUnderscore(val)] = this[val as keyof this];
			});
		}

		if (options && options.exclude) {
			options.exclude.forEach((val) => {
				delete resultValue[this.removeLeadingUnderscore(val)];
			});
		}

		return resultValue;
	}
}
