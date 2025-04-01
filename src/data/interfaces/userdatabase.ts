import { UserData } from "../../model/userdata";
import { Result } from "../../util/result";

/**
 * Is the interface for the usermysql class
 * @author Finn Tigchelaar
 * @export
 * @interface UserDatabase
 */
export interface UserDatabase {
    readUser(email: string): Promise<Result<UserData>>;
    getUsers(offset: number): Promise<Result<UserData[]>>;
}