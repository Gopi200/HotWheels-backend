import { UserService } from "../service/userservice";
import { Request, Response } from "express";
import { RequestBodyLogin, RequestBodyPasswordChange, ResponseBodyLogin, UserCount, RequestBodyAccountCreation, RequestBodyAccountDelete } from "../util/jsonobjects";
import { Result } from "../util/result";
import { UserData } from "../model/userdata";
import { Role } from "../model/role";
import { Controller } from "./supercontroller";
import { serviceDecorator } from "../util/dependencyinjection";

/**
 * This is controller class for the user.
 * @author Finn Tigchelaar
 */
@serviceDecorator()
export class UserController extends Controller<UserService> {
	public constructor(service: UserService) {
		super(service);
	}

	/**
	 * This will get the request and will sent a response for the login functionality.
	 * @param req The express request object
	 * @param res The express response object
	 * @author Finn Tigchelaar
	 */
	public async login(req: Request, res: Response): Promise<void> {
		try {
			const requestBody: RequestBodyLogin = req.body;
			const response: Result<ResponseBodyLogin> = await this.service.handleLogin(requestBody.email, requestBody.password);

			if (response.isOk()) {
				const [status, value] = response.unwrap();
				res.cookie("sessionId", value.sessionId, { expires: new Date(value.expiryTime) });
				res.status(status).json({ role: value.role });
			} else {
				this.sendErrorResponse(response, res);
			}
		} catch {
			res.status(500).json("Internal server error");
		}
	}

	/**
	 * This will get the request and will sent a response for the accountlist functionality.
	 * @param req The express request object
	 * @param res The express response object
	 * @author Finn Tigchelaar
	 */
	public async getAccountListData(req: Request, res: Response): Promise<void> {
		try {
			const setNumber: number = +req.params.setNumber;
			const response: Result<UserData[]> = await this.service.handleAccounts(setNumber);

			this.sendFullResponse(response, res, { exclude: ["password"] });
		} catch {
			res.status(500).json("Internal server error");
		}
	}

	/**
	 * This will get the request and will sent a response for the amount of the account list.
	 * @param _req The express request object
	 * @param res The express response object
	 * @author Finn Tigchelaar
	 */
	public async getAccountListAmount(_req: Request, res: Response): Promise<void> {
		try {
			const response: Result<UserCount> = await this.service.handleAccountAmount();

			this.sendFullResponse(response, res);
		} catch {
			res.status(500).json("Internal server error");
		}
	}

	/**
	 * This will get the request and will send a response for if the password is changed.
	 * @param req The express request object
	 * @param res The express response object
	 * @author Finn Tigchelaar
	 */
	public async changePassword(req: Request, res: Response): Promise<void> {
		try {
			const requestBody: RequestBodyPasswordChange = req.body;
			const response: Result = await this.service.handlePasswordChange(requestBody.oldPassword, requestBody.newPassword, req.session!.email);

			if (response.isOk()) {
				res.status(200).json({
					reply: "success"
				});
			} else {
				const [errorcode, errormessage] = response.getErr();
				res.status(errorcode).json(errormessage);
			}
		} catch {
			res.status(500).json("Internal server error");
		}
	}

	/**
	 * This will get the request with account creation data and will sent a response with a password.
	 * @param req The express request object
	 * @param res The express response object
	 * @author Finn Tigchelaar
	 */
	public async accountCreation(req: Request, res: Response): Promise<void> {
		try {
			const requestBody: RequestBodyAccountCreation = req.body;
			const response: Result<{ password: string }> = await this.service.handleAccountCreation(requestBody.email, requestBody.firstname, requestBody.lastname, requestBody.department);

			this.sendFullResponse(response, res);
		} catch {
			res.status(500).json("Internal server error");
		}
	}

	/**
	 * This will get the request with the email of the user that needs to be deleted and will sent a response.
	 * @param req The express request object
	 * @param res The express response object
	 * @author Finn Tigchelaar
	 */
	public async deleteUserAccount(req: Request, res: Response): Promise<void> {
		try {
			const requestBody: RequestBodyAccountDelete = req.body;
			const response: Result = await this.service.handleAccountDeletion(requestBody.email);

			this.sendFullResponse(response, res);
		} catch {
			res.status(500).json("Internal server error");
		}
	}

	/**
	 * This will get the request with the email, deparment and role of the user that needs to be updated and will sent a response.
	 * @param req The express request object
	 * @param res The express response object
	 * @author Finn Tigchelaar
	 */
	public async updateUserAccount(req: Request, res: Response): Promise<void> {
		try {
			const requestBody: RequestBodyAccountDelete = req.body;
			const response: Result = await this.service.handleAccountUpdate(requestBody.email, requestBody.department, requestBody.role);

			this.sendFullResponse(response, res);
		} catch {
			res.status(500).json("Internal server error");
		}
	}

	/**
	 * This will get the request to get roles and will sent all roles as response.
	 * @param _req The express request object
	 * @param res The express response object
	 * @author Finn Tigchelaar
	 */
	public async getAllRoles(_req: Request, res: Response): Promise<void> {
		try {
			const response: Result<Role[]> = await this.service.handleRoles();

			this.sendFullResponse(response, res);
		} catch {
			res.status(500).json("Internal server error");
		}
	}

	/**
	 * Deletes the given session.
	 * @param req The express request object
	 * @param res The express response object
	 * @author Robin Walthuis
	 */
	public async logout(req: Request, res: Response): Promise<void> {
		try {
			const response: Result = this.service.handleLogout(req.cookies.sessionId);

			if (response.isOk()) {
				res.sendStatus(200);
			} else {
				res.sendStatus(response.getErr()[0]);
			}
		} catch {
			res.sendStatus(500);
		}
	}
}
