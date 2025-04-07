import express from "express";
import config from "dotenv";
import { SequelizeDatabase } from "./data/ormdatabase";
import { RelationalDatabase } from "./data/relationaldatabase";
import adminRouter from "./routes/adminroutes";
import { UserController } from "./controller/usercontroller";
import { cookieParser } from "./middleware/cookies";
import { Server } from "http";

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

const userController: UserController = new UserController();

app.post("/login", (req: express.Request, res: express.Response) => {
    userController.login(req, res);
});

app.get("/accountlist/amount", (req: express.Request, res: express.Response) => {
    userController.accountListAmount(req, res);
});

app.get("/accountlist/:setNumber", (req: express.Request, res: express.Response) => {
    userController.accountListData(req, res);
});

/**
 * Endpoint used for deleting user sessions
 * @author Robin Walthuis
 */
app.delete("/session", cookieParser, (req: express.Request, res: express.Response) => {
    userController.logout(req, res);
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

config.config({ path: "./config.env" });

// set port, listen for requests
const port: number | string = process.env.PORT || 3002;
export const server: Server = app.listen(port, () => {
    console.log(`Server is running on localhost:${port}`);
});
