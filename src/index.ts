import config from "dotenv";

config.config({ path: "./config.env" });

import express from "express";
import { SequelizeDatabase } from "./data/ormdatabase";
import { RelationalDatabase } from "./data/relationaldatabase";
import adminRouter from "./routes/adminroutes";
import { UserController } from "./controller/usercontroller";
import { cookieParser } from "./middleware/cookies";
import { Server } from "http";
import { TripController } from "./controller/trip_controller";
import { TripService } from "./service/trip_service";
import { TripMySql } from "./data/models/trip_mysql";
import employee from "./routes/employeeroutes";
import { Session } from "./util/sessionmanager";

declare module "express-serve-static-core" {
	interface Request {
		session?: Session;
	}
}

sequelizeSync();

export const app: express.Application = express();

app.use(function (_req: express.Request, res: express.Response, next: express.NextFunction) {
	res.setHeader("Access-Control-Allow-Origin", "http://localhost:4200");
	res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS, PUT, PATCH, DELETE");
	res.setHeader("Access-Control-Allow-Headers", "X-Requested-With,content-type");
	res.setHeader("Access-Control-Allow-Credentials", "true");
	next();
});

// parse requests of content-type - application/json
app.use(express.json());

// parse requests of content-type - application/x-www-form-urlencoded
app.use(express.urlencoded({ extended: true }));

//Uses de Admin Routes.
app.use("/admin", adminRouter);

//Use the employee router
app.use("/employee", employee);

const userController: UserController = new UserController();

app.post("/login", (req: express.Request, res: express.Response) => {
	userController.login(req, res);
});

/**
 * Endpoint used for deleting user sessions
 * @author Robin Walthuis
 */
app.delete("/session", cookieParser, (req: express.Request, res: express.Response) => {
	userController.logout(req, res);
});

const tripController = new TripController(new TripService(new TripMySql()));

app.post("/trip", (req: express.Request, res: express.Response) => {
  tripController.createTrip(req, res);
});

function sequelizeSync(): void {
	config.config({ path: "./config.env" });
	let force: boolean | undefined = RelationalDatabase.convertToBoolean(process.env.FORCE);

	if (force === undefined) {
		force = false;
	}

	SequelizeDatabase.getSequelize()
		?.sync({ force: force })
		.then((result) => {
			console.log("Connected to the database");
			console.log(result.models);
		})
		.catch((error: Error) => {
			console.error("Unable to connect to the database:", error);
		});
}

// set port, listen for requests
if (process.env.NODE_ENV !== "test") {
	const port: number | string = process.env.PORT || 3002;
	app.listen(port, () => {
		console.log(`Server is running on localhost:${port}`);
	});
}
