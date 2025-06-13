import { Request, Response, Router } from "express";
import { loginMiddleware } from "../middleware/auth";
import { cookieParser } from "../middleware/cookies";
import { EmissionController } from "../controller/emissioncontroller";
import { TripController } from "../controller/tripcontroller";
import { UserController } from "../controller/usercontroller";
import { preflightMiddleware } from "../middleware/preflight";
import { DependencyInjectionContainer } from "../util/dependencyinjection";

const employee: Router = Router();

employee.use(preflightMiddleware);
employee.use(cookieParser);
employee.use(loginMiddleware(["MEDEWERKER", "MANAGEMENT", "ADMIN"]));

employee.get("/emission/types", (req: Request, res: Response) => {
	DependencyInjectionContainer.getInstance().getController(EmissionController).getEmissionTypes(req, res);
});

employee.get("/emission/:year", (req: Request, res: Response) => {
	DependencyInjectionContainer.getInstance().getController(EmissionController).getUserEmission(req, res);
});

employee.get("/trips/amount", (req: Request, res: Response) => {
	DependencyInjectionContainer.getInstance().getController(TripController).getTripAmountByUser(req, res);
});

employee.get("/trips/:setNumber", (req: Request, res: Response) => {
	DependencyInjectionContainer.getInstance().getController(TripController).getTripSetByUser(req, res);
});

employee.post("/trip", (req: Request, res: Response) => {
	DependencyInjectionContainer.getInstance().getController(TripController).createTrips(req, res);
});

employee.put("/trip", (req: Request, res: Response) => {
	DependencyInjectionContainer.getInstance().getController(TripController).updateTrip(req, res);
});

employee.delete("/trip", (req: Request, res: Response) => {
	DependencyInjectionContainer.getInstance().getController(TripController).deleteTrip(req, res);
});

/**
 * @author Finn Tigchelaar
 */
employee.patch("/password", (req: Request, res: Response) => {
	DependencyInjectionContainer.getInstance().getController(UserController).changePassword(req, res);
});

export default employee;
