import { UserData } from "../model/userdata";
import * as passwordUtil from "../util/password";
import { Ok, Err, Result } from "../util/result";
import { SessionManager } from "../util/sessionmanager";
import { databaseInterface } from "../data/interfaces/database";
import { UserMysql } from "../data/models/usermysql";
import { UserSequilize } from "../data/models/user.sequelize";


/**
 * Is the service class for users.
 * @author Finn Tigchelaar
 * @export
 * @class UserService
 */
export class UserService {

    private mysqlUserObject: databaseInterface.UserDatabase;

    /**
     * Creates an instance of UserService.
     * @author Finn Tigchelaar
     * @param {UserMysql} [mysqlUserObject=new UserMysql()]
     * @memberof UserService
     */
    public constructor(mysqlUserObject?: databaseInterface.UserDatabase) {
        if (mysqlUserObject) {
            this.mysqlUserObject = mysqlUserObject;
        } else {
            this.mysqlUserObject = process.env.DATABASE_TYPE === "sequelize" ? new UserSequilize() : new UserMysql();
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
    public async handleLogin(email: string, password: string): Promise<Result<{ sessionId: string; role: string; }>> {
        const loginData: UserData = new UserData(email, password);
        const sessions = SessionManager.initializer();

        if (loginData.verify()) {
            const result: Result<UserData> = await this.mysqlUserObject.readUser(email);
            if (result.is_ok()) {
                if (await passwordUtil.verifyPasswordWithArgon(result.unwrap().password, password)) {
                    return new Ok({ sessionId: sessions.createSession(result.unwrap().email, result.unwrap().role).unwrap(), role: result.unwrap().role });
                } else {
                    return new Err(401, "Invalid email/password");
                }
            }
            return new Err(...result.get_err());
        }
        return new Err(401, "Invalid email/password");
    }

    /**
     * Deletes a session from the session manager
     * @param sessionId The id of the session to be deleted
     * @returns Whether a session exists
     */
    public handleLogout(sessionId: string): Result {
        const sessionManager = SessionManager.initializer()
        if (sessionManager.validateSession(sessionId)) {
            SessionManager.initializer().deleteSession(sessionId)
            return new Ok()
        } else {
            return new Err(401)
        }
    }
}