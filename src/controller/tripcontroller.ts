import { Request, Response } from "express";
import { TripService } from "../service/tripservice";
import { Result } from "../util/result";
import { Trip } from "../model/trip";
import { TripResponseData } from "../util/jsonobjects";

export class TripController {
	public constructor(private tripService: TripService = new TripService()) { }

	/**
	 * Handles a request for the amount of trips a user has.
	 * @param req The express request object.
	 * @param res The express response object.
	 * @author Robin Walthuis
	 */
	public async getTripAmountByUser(req: Request, res: Response): Promise<void> {
		try {
			const response: Result<number> = await this.tripService.getTripAmountByUser(req.session!.email);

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
	public async getTripSetByUser(req: Request, res: Response): Promise<void> {
		try {
			const response: Result<Trip[]> = await this.tripService.getTripSetByUser(req.session!.email, +req.params.setNumber);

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

	/**
	 * Creates an array of trips and inserts them into the database.
	 * @param req The express request object.
	 * @param res The express response object.
	 * @author Robin Walthuis
	 */
	public async createTrip(req: Request, res: Response): Promise<void> {
		try {
			const trip: TripResponseData[] = req.body;

			const response: Result = await this.tripService.createTrips(trip, req.session!.email);

			if (response.isOk()) {
				res.sendStatus(200);
			} else {
				res.sendStatus(response.getErr()[0]);
			}

		} catch {
			res.sendStatus(500);
		}
	}
}
