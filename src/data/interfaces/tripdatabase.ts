import { Trip } from "../../model/trip";
import { Result } from "../../util/result";

export interface TripDatabase {
	getTrips(email: string, setNumber: number): Promise<Result<Trip[]>>;
	getTripAmount(email: string): Promise<Result<number>>;
}
