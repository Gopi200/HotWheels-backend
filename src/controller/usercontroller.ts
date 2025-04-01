import { UserService } from "../service/userservice";
import * as express from "express";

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
     * @param {express.Request} req
     * @param {express.Response} res
     * @return {*}  {Promise<void>}
     * @memberof UserController
     */
    public async login(req: express.Request, res: express.Response): Promise<void> {
        try {
            const response = await this.userService.handleLogin(req.body._email, req.body._password);

            if (response.is_ok()) {
                res.cookie("sessionId", response.unwrap().sessionId, { maxAge: 24 * 60 * 60 * 1000 });
                res.status(200).json(response.unwrap().role);
            } else {
                const [errorcode, errormessage] = response.get_err();
                res.status(errorcode).json(errormessage);
            }
        } catch (error) {
            res.status(500).json("Internal server error");
        }
    }

    public async accountListData(req: express.Request, res: express.Response): Promise<void> {
        try {
            const response = await this.userService.handleAccounts(req.body.id);

            if (response.is_ok()) {
                res.status(200).json(response.unwrap().map((user) => { return { firstname: user.firstname, lastname: user.lastname, email: user.email, department: user.department, role: user.role }; }));
            } else {
                const [errorcode, errormessage] = response.get_err();
                res.status(errorcode).json(errormessage);
            }
        } catch (error) {
            res.status(500).json("Internal server error");
        }
    }

    // public async accountListAmount();
}