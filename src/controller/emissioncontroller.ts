import { Request, Response } from "express";
import { EmissionService } from "../service/emissionservice";
import { Result } from "../util/result";
import { UserEmission } from "../model/useremission";

export class EmissionController {
	public constructor(private emissionService: EmissionService = new EmissionService()) { }

	/**
	 * Gets all emission of a user for a specified year.
	 * @param req The express request object
	 * @param res The express response object
	 * @author Robin Walthuis
	 */
	public async getUserEmission(req: Request, res: Response): Promise<void> {
		try {
			const response: Result<UserEmission> = await this.emissionService.getEmissionByUserYear(req.session!.email, +req.params.year);

			if (response.isOk()) {
				const responseData: UserEmission = response.unwrap();
				res.status(200).json({ emission: responseData.emission, distance: responseData.distance });
			} else {
				res.sendStatus(response.getErr()[0]);
			}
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
			const response: Result<string[]> = await this.emissionService.getEmissionTypes();

			if (response.isOk()) {
				const responseData: string[] = response.unwrap();
				res.status(200).json(responseData);
			} else {
				res.sendStatus(response.getErr()[0]);
			}
		} catch {
			res.sendStatus(500);
		}
	}
}
