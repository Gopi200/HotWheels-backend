
interface Vehicle {
    benzine: number
    electric: number
}

interface Car extends Vehicle {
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

    public constructor(businessVehicles: VehicleColumn, commutingVehicles: VehicleColumn) {
        this._businessVehicles = businessVehicles;
        this._commutingVehicles = commutingVehicles;
    }
}