import { Request, Response } from "express";
import { getCookies } from "../util/cookies";
import { Trip } from "../util/jsonobjects";
import { TripService } from "../service/trip_service";

/**
 * @author Tin Nguyen
 */
export class TripController {
  private tripservice: TripService;

  public constructor(tripservice: TripService) {
    this.tripservice = tripservice;
  }

  public async createTrip(req: Request, res: Response): Promise<void> {
    try {
      const trip: Trip = req.body;
      //   const cookies = getCookies(req.headers.cookie as string);
      //   const sessionId: string = cookies.sessionId;

      const sessionId = "123";

      await this.tripservice.createTrip(trip, sessionId);
      res.sendStatus(200);
    } catch {
      res.sendStatus(500);
    }
  }
}