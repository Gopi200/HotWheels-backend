//TODO babel installeren???

import express from 'express';
import config from 'dotenv';
import { StudentService } from './service/studentservice';
import { StudentClassController } from './controller/studentcontroller';
import { mysqlData as mySequelize } from './data/models/student.sequelize';
import { databaseInterface } from './data/interfaces/database';
import { ORMDatabase } from './data/ormdatabase';
import { RelationalDatabase } from './data/relationaldatabase';
import { mysqlData } from './data/models/student';
import adminRouter from "./routes/adminroutes";
import { checkLoginStatus } from "./middleware/auth";
import { UserController } from './controller/usercontroller';
import { cookieParser } from './middleware/cookies';
import { TripController } from './controller/trip_controller';
import { TripService } from './service/trip_service';
import { TripMySql } from './data/models/trip_mysql';

sequelizeSync();

export const app = express();


app.use(function (req: express.Request, res: express.Response, next: express.NextFunction) {
    res.setHeader('Access-Control-Allow-Origin', 'http://localhost:4200');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, PATCH, DELETE');
    res.setHeader('Access-Control-Allow-Headers', 'X-Requested-With,content-type');
    res.setHeader('Access-Control-Allow-Credentials', "true");
    next();
});

// parse requests of content-type - application/json
app.use(express.json());

// parse requests of content-type - application/x-www-form-urlencoded
app.use(express.urlencoded({ extended: true }));

//Uses de Admin Routes.
app.use('/admin', adminRouter)

// simple route
app.get("/", (req: express.Request, res: express.Response) => {
    res.status(200).json(
        { "Reply": "Hello world!" }
    );
});

let studentController: StudentClassController;


function initStudentEndpoints(): void {
    let studentDAO: databaseInterface.StudentDatabaseInteraction;
    if (process.env.DATABASE_TYPE === "sequilize") {
        studentDAO = new mySequelize.StudentSequilize();
    }
    else {
        studentDAO = new mysqlData.StudentDAO();
    }
    const studentService: StudentService = new StudentService(studentDAO);

    initStudentController(studentService);
}

export async function initStudentController(studentService: StudentService) {
    studentController = new StudentClassController(studentService);
    await studentService.initStudentArray();
}

initStudentEndpoints();

const userController: UserController = new UserController();

app.post("/login", (req: express.Request, res: express.Response) => {
    userController.login(req, res);
});

/**
 * Endpoint used for deleting user sessions
 * @author Robin Walthuis
 */
app.use("/session", cookieParser)
app.delete("/session", (req: express.Request, res: express.Response) => {
    userController.logout(req, res)
})


app.get("/student/all", (req: express.Request, res: express.Response) => {
    studentController.getStudents(req, res);
});

app.get("/student/:id", (req: express.Request, res: express.Response) => {
    studentController.getStudent(req, res);
});

app.post("/student", (req: express.Request, res: express.Response) => {
    studentController.addStudent(req, res);
});

app.patch("/student", (req: express.Request, res: express.Response) => {
    studentController.resetStudents(req, res);
});

const tripController = new TripController(new TripService(new TripMySql()));

app.post("/trip", (req: express.Request, res: express.Response) => {
  tripController.createTrip(req, res);
});

function sequelizeSync(): void {
    config.config({ path: './config.env' });
    let force: boolean | undefined = RelationalDatabase.convertToBoolean(process.env.FORCE);
    if (force === undefined) {
        force = false;
    }
    ORMDatabase.getSequilize()?.sync({ force: force })
        .then((result) => {
            console.log('Connected to the database');
            console.log(result.models);
        })
        .catch((error: Error) => {
            console.error('Unable to connect to the database:', error);
        });
}

config.config({ path: "./config.env" });

// set port, listen for requests
const PORT = process.env.PORT || 3002;
export let server =
    app.listen(PORT, () => {
        console.log(`Server is running on localhost:${PORT}`);
    });
