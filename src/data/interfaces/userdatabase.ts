import { AccountCreationData } from "../../model/accountcreationdata";
import { UserData } from "../../model/userdata";
import { UserCount } from "../../util/jsonobjects";
import { Result } from "../../util/result";

/**
 * Is the interface for the usermysql class
 * @author Finn Tigchelaar
 */
export interface UserDatabase {
    getUserByEmail(email: string): Promise<Result<UserData>>;
    getUsers(offset: number): Promise<Result<UserData[]>>;
    getUsersAmount(): Promise<Result<UserCount>>;
    createUser(newAccount: AccountCreationData): Promise<Result<void>>;
}
