
// export interface Vehicle {
//     benzine: number
//     electric: number
// }

// export interface Car extends Vehicle {
//     hybrid: number
//     diesel: number
//     other: number
// }

// export interface VehicleColumn {
//     car: Car
//     motor: Vehicle
//     scooter: Vehicle
//     bike: number;
//     publicTransport: number;
// }

export interface YearReportInterface {
    businessVehicles: Record<string, number>
    commutingVehicles: Record<string, number>
}

export interface YearReportEmissionData {
    totalEmission: number
}

export class YearReportResponseData implements YearReportInterface {
    private _businessVehicles: Record<string, number>;

    public get businessVehicles(): Record<string, number> {
        return this._businessVehicles;
    }

    public set businessVehicles(value: Record<string, number>) {
        this._businessVehicles = value;
    }

    private _commutingVehicles: Record<string, number>;
    public get commutingVehicles(): Record<string, number> {
        return this._commutingVehicles;
    }
    public set commutingVehicles(value: Record<string, number>) {
        this._commutingVehicles = value;
    }

    private _totalEmission: YearReportEmissionData;
    public get totalEmission(): YearReportEmissionData {
        return this._totalEmission;
    }
    public set totalEmission(value: YearReportEmissionData) {
        this._totalEmission = value;
    }

    public constructor(businessVehicles: Record<string, number>, commutingVehicles: Record<string, number>, totalEmission: YearReportEmissionData) {
        this._businessVehicles = businessVehicles;
        this._commutingVehicles = commutingVehicles;
        this._totalEmission = totalEmission;

    }
}