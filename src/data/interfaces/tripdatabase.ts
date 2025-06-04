import { Trip } from "../../model/trip";
import { Result } from "../../util/result";
import { DatabaseInteraction } from "./superdatabase";

export interface TripDatabase extends DatabaseInteraction {
	getTripSetByUser(email: string, setNumber: number): Promise<Result<Trip[]>>;
	getTripAmountByUser(email: string): Promise<Result<number>>;
	createTrips(trips: Trip[]): Promise<Result>;
}
