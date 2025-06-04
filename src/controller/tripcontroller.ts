import { Request, Response } from "express";
import { TripService } from "../service/tripservice";
import { Result } from "../util/result";
import { Trip } from "../model/trip";
import { Controller } from "./supercontroller";
import { TripIdentifierInterface, TripResponseData, UpdateTripData } from "../util/jsonobjects";
import { serviceDecorator } from "../util/dependencyinjection";

@serviceDecorator()
export class TripController extends Controller<TripService> {
	public constructor(service: TripService) {
		super(service);
	}

	/**
	 * Handles a request for the amount of trips a user has.
	 * @param req The express request object.
	 * @param res The express response object.
	 * @author Robin Walthuis
	 */
	public async getTripAmountByUser(req: Request, res: Response): Promise<void> {
		try {
			const response: Result<{ amount: number }> = await this.service.getTripAmountByUser(req.session!.email);

			this.sendFullResponse(response, res);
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
			const response: Result<Trip[]> = await this.service.getTripSetByUser(req.session!.email, +req.params.setNumber);

			this.sendFullResponse(response, res, { exclude: ["email"] });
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
	public async createTrips(req: Request, res: Response): Promise<void> {
		try {
			const trip: TripResponseData[] = req.body;

			const response: Result = await this.service.createTrips(trip, req.session!.email);

			this.sendFullResponse(response, res);
		} catch {
			res.sendStatus(500);
		}
	}

	/**
	 * Handles a request to update a trip.
	 * @param req The express request object.
	 * @param res The express response object.
	 * @author Robin Walthuis
	 */
	public async updateTrip(req: Request, res: Response): Promise<void> {
		try {
			const updateTripData: UpdateTripData = req.body;

			const response: Result = await this.service.updateTrip(updateTripData, req.session!.email);

			this.sendFullResponse(response, res);
		} catch {
			res.sendStatus(500);
		}
	}

	/**
	 * Handles a request to delete a trip.
	 * @param req The express request object.
	 * @param res The express response object.
	 * @author Robin Walthuis
	 */
	public async deleteTrip(req: Request, res: Response): Promise<void> {
		try {
			const deleteTripData: TripIdentifierInterface = req.body;

			const response: Result = await this.service.deleteTrip(deleteTripData, req.session!.email);

			this.sendFullResponse(response, res);
		} catch {
			res.sendStatus(500);
		}
	}
}
