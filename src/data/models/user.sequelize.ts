import { UserSequelizeObject } from "./orm/user";
import { PasswordSequelizeObject } from "./orm/password";
import { UserData } from "../../model/userdata";
import { UserCount, UserObject } from "../../util/jsonobjects";
import { Err, Ok, Result } from "../../util/result";
import { UserDatabase } from "../interfaces/userdatabase";
import { col, Sequelize } from "sequelize";
import { TripSequelizeObject } from "./orm/trip";
import { EmissionTypeSequelizeObject } from "./orm/emissiontype";
import { SequelizeDatabase } from "../ormdatabase";

/**
 * The sequelize class for users.
 * @author Finn Tigchelaar
 */
export class UserSequilize implements UserDatabase {
	public constructor() {}

	/**
	 * Function to get the data of a user.
	 * @param email The email of the user being requested from the database
	 * @returns A result containing user data
	 * @author Finn Tigchelaar
	 */
	public async getUserByEmail(email: string): Promise<Result<UserData>> {
		const userSequelize: UserSequelizeObject | null = await UserSequelizeObject.findOne({
			include: [
				{
					model: PasswordSequelizeObject,
					attributes: [],
					as: "Password"
				}
			],
			where: {
				email: email
			},
			attributes: [[col("Password.hash"), "hash"], "email", "firstName", "lastName", ["UserRole_name", "role"], ["Department_name", "department"]]
		});

		if (userSequelize) {
			const user: UserObject = userSequelize.get();
			const result: UserData = new UserData(user.email, user.hash, user.role, user.firstName, user.lastName, user.department);
			return new Ok(result);
		}

		return new Err(401, "Invalid email/password");
	}

	/**
	 * Function to get all users.
	 * @param offset Is the number to choose which set of accounts to pick.
	 * @returns A result containing userdata array.
	 * @author Finn Tigchelaar
	 */
	public async getUsers(offset: number): Promise<Result<UserData[]>> {
		const sequelize: Sequelize = SequelizeDatabase.getSequelize() as Sequelize;

		const userSequelize: UserSequelizeObject[] = await UserSequelizeObject.findAll({
			attributes: [
				[col("Password.hash"), "hash"],
				"email",
				"firstName",
				"lastName",
				["UserRole_name", "role"],
				["Department_name", "department"],
				[sequelize.literal("ROUND(SUM(`Trip`.distance * `Trip->EmissionType`.emission)/1000, 1)"), "emission"]
			],
			include: [
				{
					model: PasswordSequelizeObject,
					attributes: []
				},
				{
					model: TripSequelizeObject,
					include: [
						{
							model: EmissionTypeSequelizeObject,
							attributes: []
						}
					],
					attributes: []
				}
			],

			group: ["UserSequelizeObject.email"],
			order: [
				["lastName", "ASC"],
				["firstName", "ASC"]
			],
			limit: 50,
			offset: offset,
			subQuery: false
		});

		if (userSequelize) {
			const user: UserObject[] = userSequelize.map((user) => {
				return user.get();
			});
			return new Ok(
				user.map((user) => {
					return new UserData(user.email, user.hash, user.role, user.firstName, user.lastName, user.department, user.emission);
				})
			);
		}

		return new Err(401, "Invalid email/password");
	}

	/**
	 * Function to get amount of users.
	 * @returns a result containing a usercount.
	 * @author Finn Tigchelaar
	 */
	public async getUsersAmount(): Promise<Result<UserCount>> {
		const count: number = await UserSequelizeObject.count({
			col: "email"
		});
		const userCount: UserCount = { count };
		return new Ok(userCount);
	}
}
