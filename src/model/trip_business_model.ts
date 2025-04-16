/**
 * @author Tin Nguyen
 */

export class TripBusinessModel {
  public email: string;
  public date: number;
  public distance: number;
  public business: boolean;
  public emissionType: string;

  public constructor(
    email: string,
    date: number,
    distance: number,
    business: boolean,
    emissionType: string
  ) {
    this.email = email;
    this.date = date;
    this.distance = distance;
    this.business = business;
    this.emissionType = emissionType;
  }
}

// const nieuweTrip = new TripBusinessModel("dadada", 123141, 23, true, "diesel")
