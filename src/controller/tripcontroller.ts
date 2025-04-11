import { Request, Response } from "express";
import { TripService } from "../service/tripservice";
import { Result } from "../util/result";
import { Trip } from "../model/trip";

export class TripController {
	public constructor(private tripService: TripService = new TripService()) {}

	/**
	 * Handles a request for the amount of trips a user has.
	 * @param req The express request object.
	 * @param res The express response object.
	 * @author Robin Walthuis
	 */
	public async getTripAmount(req: Request, res: Response): Promise<void> {
		try {
			const response: Result<number> = await this.tripService.getTripAmount(req.cookies.sessionId);

			if (response.isOk()) {
				const responseData: number = response.unwrap();
				res.status(200).json({ amount: responseData });
			} else {
				res.sendStatus(response.getErr()[0]);
			}
		} catch {
			res.sendStatus(500);
		}
	}

	/**
	 * Handles a request to get a set of at most 50 trips of a user.
	 * @param req The express request object.
	 * @param res The express response object.
	 * @author Robin Walthuis
	 */
	public async getTrips(req: Request, res: Response): Promise<void> {
		try {
			const response: Result<Trip[]> = await this.tripService.getTrips(req.cookies.sessionId, +req.params.setNumber);

			if (response.isOk()) {
				const responseData: Trip[] = response.unwrap();
				res.status(200).json(
					responseData.map((trip) => {
						return trip.jsonify();
					})
				);
			} else {
				res.sendStatus(response.getErr()[0]);
			}
		} catch {
			res.sendStatus(500);
		}
	}
}
