import { Pool } from "mysql2/typings/mysql/lib/Pool";
import { RelationalDatabase } from "../relationaldatabase";
import { RowDataPacket } from "mysql2";
import { UserData } from "../../model/userdata";
import { Err, Ok, Result } from "../../util/result";
import { UserDatabase } from "../interfaces/userdatabase";
import { UserObject } from "../../util/jsonobjects";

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
            const userData: UserData = new UserData(result.email, result.hash, result.role);
            return new Ok(userData);
        }

        return new Err(401, "Invalid email/password");
    }
}
