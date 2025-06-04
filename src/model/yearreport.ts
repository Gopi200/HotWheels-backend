import { BusinessModel } from "./businessmodel";

export interface YearReportDistance {
	name: string;
	totalDistance: string;
	business: number;
}

export interface YearReportEmissionData {
	totalEmission: number;
}

export class YearReportResponseData extends BusinessModel {
	private _businessVehicles: Record<string, number>;

	private get businessVehicles(): Record<string, number> {
		return this._businessVehicles;
	}

	private set businessVehicles(value: Record<string, number>) {
		this._businessVehicles = value;
	}

	private _commutingVehicles: Record<string, number>;
	private get commutingVehicles(): Record<string, number> {
		return this._commutingVehicles;
	}
	private set commutingVehicles(value: Record<string, number>) {
		this._commutingVehicles = value;
	}

	private _totalEmission: YearReportEmissionData;
	private get totalEmission(): YearReportEmissionData {
		return this._totalEmission;
	}
	private set totalEmission(value: YearReportEmissionData) {
		this._totalEmission = value;
	}

	public constructor(businessVehicles: Record<string, number>, commutingVehicles: Record<string, number>, totalEmission: YearReportEmissionData) {
		super();
		this._businessVehicles = businessVehicles;
		this._commutingVehicles = commutingVehicles;
		this._totalEmission = totalEmission;
	}
}
