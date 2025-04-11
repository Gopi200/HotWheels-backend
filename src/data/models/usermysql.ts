import { Pool } from "mysql2/typings/mysql/lib/Pool";
import { RelationalDatabase } from "../relationaldatabase";
import { RowDataPacket } from "mysql2";
import { UserData } from "../../model/userdata";
import { Err, Ok, Result } from "../../util/result";
import { UserDatabase } from "../interfaces/userdatabase";
import { UserCount, UserObject } from "../../util/jsonobjects";
import { AccountCreationData } from "../../model/accountcreationdata";
import { MysqlError } from "../interfaces/mysqlerror";

/**
 * This is the mysql user class.
 * @author Finn Tigchelaar
 */
export class UserMysql implements UserDatabase {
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

        if (result != null || result != undefined) {
            const userData: UserData = new UserData(result.email, result.hash, result.role, result.firstName, result.lastName, result.department);
            return new Ok(userData);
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
        const pool: Pool | null = RelationalDatabase.getPool();

        if (pool != null) {
            const [results] = await pool.promise().execute<RowDataPacket[]>("SELECT User.*, Password.hash FROM User JOIN Password ON Password.User_email = User.email ORDER BY lastName, firstName LIMIT 50 OFFSET ?;", [offset.toString()]);

            if (results != null && results != undefined) {
                return new Ok((results).map((user) => { return new UserData(user.email, user.hash, user.UserRole_name, user.firstName, user.lastName, user.Department_name); }));
            }

            return new Err(204, "No accounts retrieved");
        }

        return new Err(500, "Internal server error");
    }

    /**
     * Function to get amount of users.
     * @returns a result containing a usercount.
     * @author Finn Tigchelaar
     */
    public async getUsersAmount(): Promise<Result<UserCount>> {
        const pool: Pool | null = RelationalDatabase.getPool();

        if (pool != null) {
            const [results] = await pool.promise().execute<RowDataPacket[]>("SELECT COUNT(email) AS count FROM User;");

            if (results[0] != null && results[0] != undefined) {
                return new Ok(results[0] as UserCount);
            }

            return new Err(204, "No count retrieved");
        }

        return new Err(500, "Internal server error");
    }

    /**
     * Creates a new account in the database.
     * @param newAccount data of the new account.
     * @returns a Ok or Err.
     * @author Finn Tigchelaar
     */
    public async createUser(newAccount: AccountCreationData): Promise<Result<void>> {
        try {
            const pool: Pool = RelationalDatabase.getPool() as Pool;

            await pool.promise().query<RowDataPacket[]>(
                `INSERT INTO user(email, firstname, lastname, Department_name) VALUES(?, ?, ?, ?);
                INSERT INTO password(hash, User_email) VALUES(?, ?);`,
                [newAccount.email, newAccount.firstname, newAccount.lastname, newAccount.department, newAccount.hash, newAccount.email]
            );
            return new Ok();
        } catch (error) {
            const mysqlErr: MysqlError = error as MysqlError;

            if (mysqlErr.errno === 1062) {
                return new Err(409, "User already exists");
            }

            return new Err(500, "Internal server error");
        }
    }
}
