import { YearReportDistance, YearReportEmissionData, YearReportResponseData } from "../model/yearreport";

export class YearreportModelFactory {
	private static instance: YearreportModelFactory | null = null;

	private constructor() {}

	/**
	 * Creates a new or returns the existing instance of the singleton.
	 * @returns The singleton instance.
	 * @author Robin Walthuis
	 */
	public static getInstance(): YearreportModelFactory {
		if (YearreportModelFactory.instance == null) {
			YearreportModelFactory.instance = new YearreportModelFactory();
		}

		return YearreportModelFactory.instance;
	}

	/**
	 * Creates a year report response data business model from the data retrieved from the database.
	 * @param distances The total distance per vehicle type.
	 * @param totalEmission The total emission for this year.
	 * @returns A year report response data object
	 * @author Robin Walthuis
	 */
	public createYearreportResponseData(distances: YearReportDistance[], totalEmission: YearReportEmissionData): YearReportResponseData {
		const businessVehicles: Record<string, number> = {};

		distances.forEach((distance) => {
			businessVehicles[distance.name] = distance.business ? +distance.totalDistance : 0;
		});

		const commutingVehicles: Record<string, number> = Object.fromEntries(
			Object.keys(businessVehicles).map((key) => {
				return [key, 0];
			})
		);

		distances.forEach((distance) => {
			if (distance.business === 0) {
				commutingVehicles[distance.name] = +distance.totalDistance;
			}
		});

		return new YearReportResponseData(businessVehicles, commutingVehicles, totalEmission);
	}
}
