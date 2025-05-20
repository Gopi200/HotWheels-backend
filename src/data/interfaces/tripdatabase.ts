import { Trip } from "../../model/trip";
import { Result } from "../../util/result";

export interface TripDatabase {
	getTripSetByUser(email: string, setNumber: number): Promise<Result<Trip[]>>;
	getTripAmountByUser(email: string): Promise<Result<number>>;
	createTrips(trips: Trip[]): Promise<Result>;
}
