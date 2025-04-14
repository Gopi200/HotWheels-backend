import { Request, Response, Router } from "express";
import { loginMiddleware } from "../middleware/auth";
import { cookieParser } from "../middleware/cookies";
import { EmissionController } from "../controller/emissioncontroller";

const employee: Router = Router();

employee.use(cookieParser);
employee.use(loginMiddleware(["MEDEWERKER", "MANAGEMENT", "ADMIN"]));

const emissionController: EmissionController = new EmissionController();

employee.get("/emission/:year", (req: Request, res: Response) => {
	emissionController.getUserEmission(req, res);
});

export default employee;
