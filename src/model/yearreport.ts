
export interface Vehicle {
    benzine: number
    electric: number
}

export interface Car extends Vehicle {
    hybrid: number
    diesel: number
    other: number
}

export interface VehicleColumn {
    car: Car
    motor: Vehicle
    scooter: Vehicle
    bike: number;
    publicTransport: number;
}

export interface YearReportInterface {
    businessVehicles: VehicleColumn
    commutingVehicles: VehicleColumn
    
}

export interface YearReportEmissionData{
    totalEmission: number
}

export class YearReportResponseData implements YearReportInterface {
    private _businessVehicles: VehicleColumn;

    public get businessVehicles(): VehicleColumn {
        return this._businessVehicles;
    }

    public set businessVehicles(value: VehicleColumn) {
        this._businessVehicles = value;
    }

    private _commutingVehicles: VehicleColumn;
    public get commutingVehicles(): VehicleColumn {
        return this._commutingVehicles;
    }
    public set commutingVehicles(value: VehicleColumn) {
        this._commutingVehicles = value;
    }

    private _totalEmission: YearReportEmissionData;
    public get totalEmission(): YearReportEmissionData {
        return this._totalEmission;
    }
    public set totalEmission(value: YearReportEmissionData) {
        this._totalEmission = value;
    }

    public constructor(businessVehicles: VehicleColumn, commutingVehicles: VehicleColumn, totalEmission: YearReportEmissionData) {
        this._businessVehicles = businessVehicles;
        this._commutingVehicles = commutingVehicles;
        this._totalEmission = totalEmission;

    }
}