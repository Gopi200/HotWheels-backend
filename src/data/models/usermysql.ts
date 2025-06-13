import { Pool } from "mysql2/typings/mysql/lib/Pool";
import { RelationalDatabase } from "../relationaldatabase";
import { RowDataPacket } from "mysql2";
import { UserData } from "../../model/userdata";
import { Err, Ok, Result } from "../../util/result";
import { UserDatabase } from "../interfaces/userdatabase";
import { PasswordChange } from "../../model/passwordchange";
import { UserCount, UserObject, MysqlError } from "../../util/jsonobjects";
import { AccountCreationData } from "../../model/accountcreationdata";
import { UserModelFactory } from "../../util/usermodelfactory";
import { handleSqlError } from "../../util/errorhandler";
import { UpdateUser } from "../../model/updateuser";
import { Role } from "../../model/role";
import { dataModelDecorator } from "../../util/dependencyinjection";

/**
 * This is the mysql user class.
 * @author Finn Tigchelaar
 */
@dataModelDecorator("user", "SQL")
export class UserMysql implements UserDatabase {
	private factory: UserModelFactory = UserModelFactory.initializer();

	/**
	 * Gets user data from the MySQL database.
	 * @param email The email of the user being requested
	 * @returns A result containing the data of the user
	 * @author Finn Tigchelaar
	 */
	public async getUserByEmail(email: string): Promise<Result<UserData>> {
		const pool: Pool = RelationalDatabase.getPool() as Pool;

		const [results] = await pool
			.promise()
			.execute<
				RowDataPacket[]
			>("SELECT User.email, User.firstName, User.lastName, User.UserRole_name AS role, User.Department_name AS department, Password.hash FROM User JOIN Password ON Password.User_email = User.email WHERE User.email = ?;", [email]);
		const result: UserObject = results[0] as UserObject;

		if (result !== null && result !== undefined) {
			const userData: UserData = this.factory.createUserData(result.email, result.hash, result.role, result.firstName, result.lastName, result.department);
			return new Ok(200, userData);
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
		const pool: Pool = RelationalDatabase.getPool()!;

		const [results] = await pool.promise().execute<RowDataPacket[]>(
			`SELECT User.email, User.firstName, User.lastName, User.UserRole_name AS role, User.Department_name AS department , Password.hash, (
                SELECT ROUND(SUM(distance * emission)/1000, 1) FROM HotWheels.Trip, HotWheels.EmissionType 
                WHERE User_email=User.email AND HotWheels.EmissionType.name = EmissionType_name) AS emission FROM User
                JOIN Password ON Password.User_email = User.email
                ORDER BY lastName, firstName
                LIMIT 50 OFFSET ?;`,
			[offset.toString()]
		);

		if (results[0] !== null && results[0] !== undefined) {
			const result: UserObject[] = results as UserObject[];
			return new Ok(
				200,
				result.map((user) => {
					return this.factory.createUserData(user.email, user.hash, user.role, user.firstName, user.lastName, user.department, user.emission);
				})
			);
		}

		return new Err(204);
	}

	/**
	 * Function to get amount of users.
	 * @returns a result containing a usercount.
	 * @author Finn Tigchelaar
	 */
	public async getUsersAmount(): Promise<Result<UserCount>> {
		const pool: Pool = RelationalDatabase.getPool()!;

		const [results] = await pool.promise().execute<RowDataPacket[]>("SELECT COUNT(email) AS count FROM User;");

		if (results[0] !== null && results[0] !== undefined) {
			return new Ok(200, results[0] as UserCount);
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
		const pool: Pool = RelationalDatabase.getPool()!;
		await pool.promise().execute<RowDataPacket[]>("UPDATE Password SET hash = ? WHERE User_email = ?;", [passwords.newPassword, passwords.email]);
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
			const pool: Pool = RelationalDatabase.getPool() as Pool;

			await pool.promise().query<RowDataPacket[]>(
				`INSERT INTO user(email, firstname, lastname, Department_name) VALUES(?, ?, ?, ?);
                INSERT INTO password(hash, User_email) VALUES(?, ?);`,
				[newAccount.email, newAccount.firstname, newAccount.lastname, newAccount.department, newAccount.hash, newAccount.email]
			);
			return new Ok(201);
		} catch (error) {
			return new Err(handleSqlError(error as MysqlError));
		}
	}

	/**
	 * Deletes a user of the given email.
	 * @param email is the email of the user that needs to be deleted.
	 * @returns a Ok object
	 * @author Finn Tigchelaar
	 */
	public async deleteUserAccount(email: string): Promise<Result> {
		const pool: Pool = RelationalDatabase.getPool() as Pool;

		await pool.promise().query<RowDataPacket[]>(
			`DELETE FROM password WHERE User_email = ?;
            DELETE FROM user WHERE email = ?;`,
			[email, email]
		);
		return new Ok(200);
	}

	/**
	 * Updates the role and department of the given user.
	 * @param userdata is an object with the needed data to update the user.
	 * @returns a Ok object
	 * @author Finn Tigchelaar
	 */
	public async updateUserAccount(userdata: UpdateUser): Promise<Result> {
		const pool: Pool = RelationalDatabase.getPool() as Pool;

		await pool.promise().execute<RowDataPacket[]>("update user set Department_name = ?, UserRole_name = ? where email = ?;", [userdata.department, userdata.role, userdata.email]);
		return new Ok(200);
	}

	/**
	 * Gets all the roles.
	 * @returns an ok object with all the roles
	 * @author Finn Tigchelaar
	 */
	public async getAllRoles(): Promise<Result<Role[]>> {
		const pool: Pool = RelationalDatabase.getPool() as Pool;

		const [results] = await pool.promise().execute<RowDataPacket[]>("select * from UserRole;");
		const result: Role[] = results as Role[];

		if (result === null && result === undefined) {
			throw new Error("Internal server error");
		}

		return new Ok(
			200,
			result.map((roles) => {
				return this.factory.createRole(roles.name);
			})
		);
	}
}
