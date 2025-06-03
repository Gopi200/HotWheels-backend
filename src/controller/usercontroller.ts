import { UserService } from "../service/userservice";
import { Request, Response } from "express";
import { RequestBodyLogin, RequestBodyPasswordChange, ResponseBodyLogin, UserCount, RequestBodyAccountCreation, RequestBodyAccountDelete } from "../util/jsonobjects";
import { Result } from "../util/result";
import { UserData } from "../model/userdata";
import { Role } from "../model/role";

/**
 * This is controller class for the user.
 * @author Finn Tigchelaar
 */
export class UserController {
	public constructor(private userService: UserService) {}

	/**
	 * This will get the request and will sent a response for the login functionality.
	 * @param req The express request object
	 * @param res The express response object
	 * @author Finn Tigchelaar
	 */
	public async login(req: Request, res: Response): Promise<void> {
		try {
			const requestBody: RequestBodyLogin = req.body;
			const response: Result<ResponseBodyLogin> = await this.userService.handleLogin(requestBody.email, requestBody.password);

			if (response.isOk()) {
				res.cookie("sessionId", response.unwrap().sessionId, { expires: new Date(response.unwrap().expiryTime) });
				res.status(200).json({ role: response.unwrap().role });
			} else {
				const [errorcode, errormessage] = response.getErr();
				res.status(errorcode).json(errormessage);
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
			const response: Result<UserData[]> = await this.userService.handleAccounts(setNumber);

			if (response.isOk()) {
				res.status(200).json(
					response.unwrap().map((user) => {
						return { firstname: user.firstname, lastname: user.lastname, email: user.email, department: user.department, role: user.role, emission: user.emission };
					})
				);
			} else {
				const [errorcode, errormessage] = response.getErr();
				res.status(errorcode).json(errormessage);
			}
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
			const response: Result<UserCount> = await this.userService.handleAccountAmount();

			if (response.isOk()) {
				res.status(200).json(response.unwrap());
			} else {
				const [errorcode, errormessage] = response.getErr();
				res.status(errorcode).json(errormessage);
			}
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
			const response: Result = await this.userService.handlePasswordChange(requestBody.oldPassword, requestBody.newPassword, req.session!.email);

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
			const response: Result<{ password: string }> = await this.userService.handleAccountCreation(requestBody.email, requestBody.firstname, requestBody.lastname, requestBody.department);

			if (response.isOk()) {
				res.status(200).json(response.unwrap());
			} else {
				const [errorcode, errormessage] = response.getErr();
				res.status(errorcode).json(errormessage);
			}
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
			const response: Result = await this.userService.handleAccountDeletion(requestBody.email);

			if (response.isOk()) {
				res.status(200).json(response.unwrap());
			} else {
				const [errorcode, errormessage] = response.getErr();
				res.status(errorcode).json(errormessage);
			}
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
			const response: Result = await this.userService.handleAccountUpdate(requestBody.email, requestBody.department, requestBody.role);

			if (response.isOk()) {
				res.status(200).json(response.unwrap());
			} else {
				const [errorcode, errormessage] = response.getErr();
				res.status(errorcode).json(errormessage);
			}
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
			const response: Result<Role[]> = await this.userService.handleRoles();

			if (response.isOk()) {
				res.status(200).json(response.unwrap());
			} else {
				const [errorcode, errormessage] = response.getErr();
				res.status(errorcode).json(errormessage);
			}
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
			const response: Result = this.userService.handleLogout(req.cookies.sessionId);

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
