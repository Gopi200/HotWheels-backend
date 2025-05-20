import { Request, Response, Router } from "express";
import { loginMiddleware } from "../middleware/auth";
import { cookieParser } from "../middleware/cookies";
import { EmissionController } from "../controller/emissioncontroller";
import { TripController } from "../controller/tripcontroller";
import { UserController } from "../controller/usercontroller";
import { preflightMiddleware } from "../middleware/preflight";
import { EndpointFactory } from "../util/endpointfactory";

const employee: Router = Router();
const userController: UserController = EndpointFactory.initializer().createUserEndpoint();

employee.use(preflightMiddleware);
employee.use(cookieParser);
employee.use(loginMiddleware(["MEDEWERKER", "MANAGEMENT", "ADMIN"]));

const emissionController: EmissionController = new EmissionController();

employee.get("/emission/types", (req: Request, res: Response) => {
	emissionController.getEmissionTypes(req, res);
});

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

employee.post("/trip", (req: Request, res: Response) => {
	tripController.createTrips(req, res);
});

employee.patch("/password", (req: Request, res: Response) => {
	userController.changePassword(req, res);
});

export default employee;
