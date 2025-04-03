import { UserData } from "../model/userdata";
import * as passwordUtil from "../util/password";
import { Err, Ok, Result } from "../util/result";
import { SessionManager } from "../util/sessionmanager";
import { UserMysql } from "../data/models/usermysql";
import { UserSequilize } from "../data/models/user.sequelize";
import { ResponseBodyLogin, UserCount } from "../util/jsonobjects";
import { UserDatabase } from "../data/interfaces/userdatabase";


/**
 * Is the service class for users.
 * @author Finn Tigchelaar
 * @export
 * @class UserService
 */
export class UserService {

    private databaseUserObject: UserDatabase;

    /**
     * Creates an instance of UserService.
     * @author Finn Tigchelaar
     * @param {UserMysql} [databaseUserObject=new UserMysql()]
     * @memberof UserService
     */
    public constructor(databaseUserObject?: UserDatabase) {
        if (databaseUserObject) {
            this.databaseUserObject = databaseUserObject;
        } else {
            this.databaseUserObject = process.env.DATABASE_TYPE === "sequelize" ? new UserSequilize() : new UserMysql();
        }
    }

    /**
     * Handles the business logic of the login.
     * @author Finn Tigchelaar
     * @param {string} email
     * @param {string} password
     * @return {*}  {Promise<Result<{ sessionId: Result<string>; role: string; }>>}
     * @memberof UserService
     */
    public async handleLogin(email: string, password: string): Promise<Result<ResponseBodyLogin>> {
        const loginData: UserData = new UserData(email, password);
        const sessions = SessionManager.initializer();

        if (loginData.verify()) {
            const result: Result<UserData> = await this.databaseUserObject.readUser(email);
            if (result.is_ok()) {
                if (await passwordUtil.verifyPasswordWithArgon(result.unwrap().password, password)) {
                    const session = sessions.createSession(result.unwrap().email, result.unwrap().role).unwrap();
                    const response: ResponseBodyLogin = { sessionId: session.sessionId, expiryTime: session.expiryTime, role: result.unwrap().role };
                    return new Ok(response);
                } else {
                    return new Err(401, "Invalid email/password");
                }
            }
            return new Err(...result.get_err());
        }
        return new Err(401, "Invalid email/password");
    }

    public async handleAccounts(id: number): Promise<Result<UserData[]>> {
        const offset: number = id * 50;
        return this.databaseUserObject.getUsers(offset);
    }

    public async handleAccountAmount(): Promise<Result<UserCount>> {
        return this.databaseUserObject.getUsersAmount();
    }

    /**
     * Deletes a session from the session manager
     * @param sessionId The id of the session to be deleted
     * @returns Whether a session exists
     */
    public handleLogout(sessionId: string): Result {
        const sessionManager = SessionManager.initializer();
        if (sessionManager.validateSession(sessionId)) {
            SessionManager.initializer().deleteSession(sessionId);
            return new Ok();
        } else {
            return new Err(401);
        }
    }
}