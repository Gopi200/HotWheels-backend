import { UserController } from "../controller/usercontroller";
import { UserDatabase } from "../data/interfaces/userdatabase";
import { UserSequelize } from "../data/models/user.sequelize";
import { UserMysql } from "../data/models/usermysql";
import { UserService } from "../service/userservice";

export class EndpointFactory {
	private static obj: EndpointFactory | null = null;

	private constructor() {}

	/**
	 * This function makes this class a singleton.
	 * @returns The endpointfactory singleton object
	 * @author Finn Tigchelaar
	 */
	public static initializer(): EndpointFactory {
		if (EndpointFactory.obj == null) {
			EndpointFactory.obj = new EndpointFactory();
		}

		return EndpointFactory.obj;
	}

	/**
	 * Creates the user objects for endpoints that uses the user flow.
	 * @returns De usercontroller object.
	 * @author Finn Tigchelaar
	 */
	public createUserEndpoint(): UserController {
		const data: UserDatabase = process.env.DATABASE_TYPE === "sequelize" ? new UserSequelize() : new UserMysql();
		const service: UserService = new UserService(data);
		return new UserController(service);
	}
}
