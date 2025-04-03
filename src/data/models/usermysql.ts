import { Pool } from "mysql2/typings/mysql/lib/Pool";
import { RelationalDatabase } from "../relationaldatabase";
import { RowDataPacket } from "mysql2";
import { UserData } from "../../model/userdata";
import { Err, Ok, Result } from "../../util/result";
import { UserDatabase } from "../interfaces/userdatabase";
import { UserCount } from "../../util/jsonobjects";

/**
 * This is the mysql user class.
 * @author Finn Tigchelaar
 * @export
 * @class UserMysql
 * @implements {UserDatabase}
 */
export class UserMysql implements UserDatabase {
    public async readUser(email: string): Promise<Result<UserData>> {
        let pool: Pool = RelationalDatabase.getPool() as Pool;

        const [results] = await pool.promise().execute<RowDataPacket[]>("SELECT User.*, Password.hash FROM User JOIN Password ON Password.User_email = User.email WHERE User.email = ?;", [email]);

        if (results[0] != null || results[0] != undefined) {
            const result: UserData = new UserData(results[0].email, results[0].hash, results[0].UserRole_name);
            return new Ok(result);
        }
        return new Err(401, "Invalid email/password");
    }

    public async getUsers(offset: number): Promise<Result<UserData[]>> {
        let pool: Pool | null = RelationalDatabase.getPool();

        if (pool != null) {
            const [results] = await pool.promise().execute<RowDataPacket[]>("SELECT User.*, Password.hash FROM User JOIN Password ON Password.User_email = User.email ORDER BY lastName, firstName LIMIT 50 OFFSET ?;", [offset.toString()]);

            if (results != null && results != undefined) {
                return new Ok((results).map((user) => { return new UserData(user.email, user.hash, user.UserRole_name, user.firstName, user.lastName, user.Department_name); }));
            }
            return new Err(204, "No accounts retrieved");
        }
        return new Err(500, "Internal server error");
    }

    public async getUsersAmount(): Promise<Result<UserCount>> {
        let pool: Pool | null = RelationalDatabase.getPool();

        if (pool != null) {
            const [results] = await pool.promise().execute<RowDataPacket[]>("SELECT COUNT(email) AS count FROM User;");

            if (results[0] != null && results[0] != undefined) {
                return new Ok(results[0] as UserCount);
            }
            return new Err(204, "No count retrieved");
        }
        return new Err(500, "Internal server error");
    }
}