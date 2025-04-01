import { databaseInterface } from "../interfaces/database";
import { Pool } from "mysql2/typings/mysql/lib/Pool";
import { RelationalDatabase } from "../relationaldatabase";
import { SingletonUser } from "../../util/singletonuser";
import { RowDataPacket } from "mysql2";
import { UserObject } from "../../util/jsonobjects";
import { UserData } from "../../model/userdata";
import { Err, Ok, Result } from "../../util/result";

/**
 * This is the mysql user class.
 * @author Finn Tigchelaar
 * @export
 * @class UserMysql
 * @implements {databaseInterface.UserDatabase}
 */
export class UserMysql implements databaseInterface.UserDatabase {
    public async readUser(email: string): Promise<Result<UserData>> {
        let pool: Pool | null = RelationalDatabase.getPool();

        if (pool != null) {
            const [results] = await pool.promise().execute<RowDataPacket[]>("SELECT User.*, Password.hash FROM User JOIN Password ON Password.User_email = User.email ORDER BY (?);", [email]);

            if (results[0] != null || results[0] != undefined) {
                return new Ok(SingletonUser.initializer().createUser(results[0] as UserObject));
            }

            return new Err(401, "Invalid email/password");
        } else {
            return new Err(500, "Internal server error");
        }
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
}