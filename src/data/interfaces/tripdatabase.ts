import { Trip } from "../../model/trip";
import { TripIdentifier } from "../../model/tripidentifier";
import { Count } from "../../util/jsonobjects";
import { Result } from "../../util/result";
import { DatabaseInteraction } from "./superdatabase";

export interface TripDatabase extends DatabaseInteraction {
	getTripSetByUser(email: string, setNumber: number): Promise<Result<Trip[]>>;
	getTripAmountByUser(email: string): Promise<Result<Count>>;
	createTrips(trips: Trip[]): Promise<Result>;
	updateTrip(oldTrip: TripIdentifier, newTrip: Trip): Promise<Result>;
	deleteTrip(trip: TripIdentifier): Promise<Result>;
}
