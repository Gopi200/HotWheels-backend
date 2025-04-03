import { UserService } from "../service/userservice";
import { Request, Response } from "express";
import { RequestBodyLogin } from "../util/jsonobjects";
import { cookieParser } from "../middleware/cookies";

/**
 * This is controller class for the user.
 * @author Finn Tigchelaar
 * @export
 * @class UserController
 */
export class UserController {
    /**
     * Creates an instance of UserController.
     * @author Finn Tigchelaar
     * @param {UserService} [userService=new UserService()]
     * @memberof UserController
     */
    public constructor(private userService: UserService = new UserService()) { }

    /**
     * This will get the request and will sent a response for the login functionality.
     * @author Finn Tigchelaar
     * @param {Request} req
     * @param {Response} res
     * @return {*}  {Promise<void>}
     * @memberof UserController
     */
    public async login(req: Request, res: Response): Promise<void> {
        try {
            const requestBody: RequestBodyLogin = req.body;
            const response = await this.userService.handleLogin(requestBody._email, requestBody._password);

            if (response.is_ok()) {
                res.cookie("sessionId", response.unwrap().sessionId, { expires: new Date(response.unwrap().expiryTime) });
                res.status(200).json({ role: response.unwrap().role });
            } else {
                const [errorcode, errormessage] = response.get_err();
                res.status(errorcode).json(errormessage);
            }
        } catch (error) {
            res.status(500).json("Internal server error");
        }
    }

    public async accountListData(req: Request, res: Response): Promise<void> {
        try {
            const setNumber = +req.params.setNumber;
            const response = await this.userService.handleAccounts(setNumber);

            if (response.is_ok()) {
                res.status(200).json(response.unwrap().map((user) => { return { firstname: user.firstname, lastname: user.lastname, email: user.email, department: user.department, role: user.role }; }));
            } else {
                const [errorcode, errormessage] = response.get_err();
                res.status(errorcode).json(errormessage);
            }
        } catch (error) {
            console.error(error);
            res.status(500).json("Internal server error");
        }
    }

    public async accountListAmount(req: Request, res: Response): Promise<void> {
        try {
            const response = await this.userService.handleAccountAmount();

            if (response.is_ok()) {
                res.status(200).json(response.unwrap());
            } else {
                const [errorcode, errormessage] = response.get_err();
                res.status(errorcode).json(errormessage);
            }
        } catch (error) {
            res.status(500).json("Internal server error");
        }
    }

    /**
     * Deletes the given session
     * @author Robin Walthuis
     * @param req The express request object
     * @param res The express response object
     */
    public async logout(req: Request, res: Response): Promise<void> {
        try {
            const response = this.userService.handleLogout(req.cookies.sessionId);
            if (response.is_ok()) {
                res.sendStatus(200);
            } else {
                res.sendStatus(response.get_err()[0]);
            }
        } catch {
            res.sendStatus(500);
        }
    }
}