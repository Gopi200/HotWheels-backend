import { Request, Response, Router } from "express";
import { loginMiddleware } from "../middleware/auth";
import { cookieParser } from "../middleware/cookies";
import { EmissionController } from "../controller/emissioncontroller";
import { TripController } from "../controller/tripcontroller";

const employee: Router = Router();

employee.use(cookieParser);
employee.use(loginMiddleware(["MEDEWERKER", "MANAGEMENT", "ADMIN"]));

const emissionController: EmissionController = new EmissionController();

employee.get("/emission/:year", (req: Request, res: Response) => {
	emissionController.getUserEmission(req, res);
});

const tripController: TripController = new TripController();

employee.get("/trips/amount", (req: Request, res: Response) => {
	tripController.getTripAmountByUser(req, res);
});

employee.get("/trips/:setNumber", (req: Request, res: Response) => {
	tripController.getTripSetByUser(req, res);
});

export default employee;
