import { PasswordChange } from "../../model/passwordchange";
import { AccountCreationData } from "../../model/accountcreationdata";
import { UserData } from "../../model/userdata";
import { UserCount } from "../../util/jsonobjects";
import { Result } from "../../util/result";
import { UpdateUser } from "../../model/updateuser";
import { Role } from "../../model/role";
import { DatabaseInteraction } from "./superdatabase";

/**
 * Is the interface for the usermysql class
 * @author Finn Tigchelaar
 */
export interface UserDatabase extends DatabaseInteraction {
	getUserByEmail(email: string): Promise<Result<UserData>>;
	getUsers(offset: number): Promise<Result<UserData[]>>;
	getUsersAmount(): Promise<Result<UserCount>>;
	updatePassword(passwords: PasswordChange): Promise<Result>;
	createUser(newAccount: AccountCreationData): Promise<Result>;
	deleteUserAccount(email: string): Promise<Result>;
	updateUserAccount(userdata: UpdateUser): Promise<Result>;
	getAllRoles(): Promise<Result<Role[]>>;
}
