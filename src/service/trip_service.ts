import { Trip } from "../util/jsonobjects";
import { TripMySql } from "../data/models/trip_mysql";

/**
 * @author Tin Nguyen
 */
export class TripService {
  private tripMySql: TripMySql;

  public constructor(tripMySql: TripMySql) {
    this.tripMySql = tripMySql;
  }

  public async createTrip(trip: Trip, sessionId: string): Promise<void> {
    const email = "finn@hva.nl"; //Haal uit session id
    const business: boolean = trip.business;

    trip.days.forEach((day) => {
      const date: number = day.date;
      const distance: number = day.distance;
      const emissionType: string = day.emissionType;

      this.tripMySql.createTrip(email, date, distance, business, emissionType);
    });
  }
}