import { UserSequelizeObject } from "./orm/user";
import { PasswordSequelizeObject } from "./orm/password";
import { UserData } from "../../model/userdata";
import { UserCount, UserObject } from "../../util/jsonobjects";
import { Err, Ok, Result } from "../../util/result";
import { UserDatabase } from "../interfaces/userdatabase";
import { AccountCreationData } from "../../model/accountcreationdata";
import { col, DatabaseError, literal } from "sequelize";
import { TripSequelizeObject } from "./orm/trip";
import { EmissionTypeSequelizeObject } from "./orm/emissiontype";
import { PasswordChange } from "../../model/passwordchange";
import { UserModelFactory } from "../../util/usermodelfactory";
import { handleSequelizeError } from "../../util/errorhandler";
import { UpdateUser } from "../../model/updateuser";
import { Role } from "../../model/role";
import { UserRoleSequelizeObject } from "./orm/userrole";
import { dataModelDecorator } from "../../util/dependencyinjection";

/**
 * The sequelize class for users.
 * @author Finn Tigchelaar
 */
@dataModelDecorator("user", "ORM")
export class UserSequelize implements UserDatabase {
	private factory: UserModelFactory = UserModelFactory.initializer();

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
			const result: UserData = this.factory.createUserData(user.email, user.hash, user.role, user.firstName, user.lastName, user.department);
			return new Ok(200, result);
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
		const userSequelize: UserSequelizeObject[] = await UserSequelizeObject.findAll({
			attributes: [
				[col("Password.hash"), "hash"],
				"email",
				"firstName",
				"lastName",
				["UserRole_name", "role"],
				["Department_name", "department"],
				[literal("ROUND(SUM(`Trip`.distance * `Trip->EmissionType`.emission)/1000, 1)"), "emission"]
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
			const users: UserData[] = userSequelize.map((user) => {
				const u: UserObject = user.get();
				return this.factory.createUserData(u.email, u.hash, u.role, u.firstName, u.lastName, u.department, u.emission);
			});
			return new Ok(200, users);
		}

		return new Err(204);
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

		if (count !== null && count !== undefined) {
			const userCount: UserCount = { count: count };
			return new Ok(200, userCount);
		}

		return new Err(500);
	}

	/**
	 * Changes the password of the user.
	 * @param passwords is the object with the data needed to change the password.
	 * @returns a type Result.
	 * @author Finn Tigchelaar
	 */
	public async updatePassword(passwords: PasswordChange): Promise<Result> {
		const result: [affectedCount: number] = await PasswordSequelizeObject.update(
			{
				hash: passwords.newPassword
			},
			{
				where: {
					User_email: passwords.email
				}
			}
		);

		if (result[0] === 0) {
			throw new Error("Could not find the user");
		}

		return new Ok(200);
	}

	/**
	 * Creates a new account in the database.
	 * @param newAccount data of the new account.
	 * @returns a Ok or Err.
	 * @author Finn Tigchelaar
	 */
	public async createUser(newAccount: AccountCreationData): Promise<Result> {
		try {
			await UserSequelizeObject.create({
				email: newAccount.email,
				firstName: newAccount.firstname,
				lastName: newAccount.lastname,
				Department_name: newAccount.department
			});

			await PasswordSequelizeObject.create({
				hash: newAccount.hash,
				User_email: newAccount.email
			});

			return new Ok(201);
		} catch (error) {
			return new Err(handleSequelizeError(error as DatabaseError));
		}
	}

	/**
	 * Deletes a user of the given email.
	 * @param email is the email of the user that needs to be deleted.
	 * @returns a Ok object
	 * @author Finn Tigchelaar
	 */
	public async deleteUserAccount(email: string): Promise<Result> {
		await PasswordSequelizeObject.destroy({
			where: {
				User_email: email
			}
		});
		await UserSequelizeObject.destroy({
			where: {
				email: email
			}
		});
		return new Ok(200);
	}

	/**
	 * Updates the role and department of the given user.
	 * @param userdata is an object with the needed data to update the user.
	 * @returns a Ok object
	 * @author Finn Tigchelaar
	 */
	public async updateUserAccount(userdata: UpdateUser): Promise<Result> {
		const result: [affectedCount: number] = await UserSequelizeObject.update(
			{
				Department_name: userdata.department,
				UserRole_name: userdata.role
			},
			{
				where: {
					email: userdata.email
				}
			}
		);

		if (result[0] === 0) {
			throw new Error("Could not find the user");
		}

		return new Ok(200);
	}

	/**
	 * Gets all the roles.
	 * @returns an ok object with all the roles
	 * @author Finn Tigchelaar
	 */
	public async getAllRoles(): Promise<Result<Role[]>> {
		const userRoleSequelize: UserRoleSequelizeObject[] = await UserRoleSequelizeObject.findAll({});

		if (!userRoleSequelize) {
			throw new Error("Internal server error");
		}

		return new Ok(
			200,
			userRoleSequelize.map((roles) => {
				const r: Role = roles.get();
				return this.factory.createRole(r.name);
			})
		);
	}
}
