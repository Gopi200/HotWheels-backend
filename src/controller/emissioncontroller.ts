import { Request, Response } from "express";
import { EmissionService } from "../service/emissionservice";
import { Result } from "../util/result";
import { UserEmission } from "../model/useremission";
import { Controller } from "./supercontroller";
import { serviceDecorator } from "../util/dependencyinjection";

@serviceDecorator()
export class EmissionController extends Controller<EmissionService> {
	public constructor(service: EmissionService) {
		super(service);
	}

	/**
	 * Gets all emission of a user for a specified year.
	 * @param req The express request object
	 * @param res The express response object
	 * @author Robin Walthuis
	 */
	public async getUserEmission(req: Request, res: Response): Promise<void> {
		try {
			const response: Result<UserEmission> = await this.service.getEmissionByUserYear(req.session!.email, +req.params.year);

			this.sendFullResponse(response, res);
		} catch {
			res.sendStatus(500);
		}
	}

	/**
	 * Gets all emission types.
	 * @param _req The express request object
	 * @param res The express response object
	 * @author Robin Walthuis
	 */
	public async getEmissionTypes(_req: Request, res: Response): Promise<void> {
		try {
			const response: Result<string[]> = await this.service.getEmissionTypes();

			this.sendFullResponse(response, res);
		} catch {
			res.sendStatus(500);
		}
	}
}
