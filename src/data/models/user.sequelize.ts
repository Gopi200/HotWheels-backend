import { SingletonUser } from "../../util/singletonuser";
import { databaseInterface } from "../interfaces/database";
import { UserSequelizeObject } from "./orm/user";
import { PasswordSequelizeObject } from "./orm/password";
import { UserData } from "../../model/userdata";
import { UserObject } from "../../util/jsonobjects";
import { Err, Ok, Result } from "../../util/result";

/**
 * The sequelize class for users.
 * @author Finn Tigchelaar
 * @export
 * @class UserSequilize
 * @implements {databaseInterface.UserDatabase}
 */
export class UserSequilize implements databaseInterface.UserDatabase {

    constructor() { }

    /**
     * Function to get the data of a user.
     * @author Finn Tigchelaar
     * @param {string} email
     * @return {*}  {Promise<Result<UserData>>}
     * @memberof UserSequilize
     */
    public async readUser(email: string): Promise<Result<UserData>> {
        try {
            const userSequelize = await UserSequelizeObject.findOne({
                include: [{
                    model: PasswordSequelizeObject,
                    attributes: ['hash']
                }],
                where: {
                    email: email
                }
            });
            if (userSequelize) {
                const user: UserObject = this.getHashOutObj(userSequelize);
                return new Ok(SingletonUser.initializer().createUser(user as UserObject));
            }
            return new Err(401, "Invalid email/password");
        } catch (error) {
            return new Err(500, "Internal server error");
        }
    }

    /**
     * This function takes the output out the database and makes it of type userobject.
     * @author Finn Tigchelaar
     * @private
     * @param {UserSequelizeObject} userSequelize
     * @return {*}  {UserObject}
     * @memberof UserSequilize
     */
    private getHashOutObj(userSequelize: UserSequelizeObject): UserObject {
        const user = userSequelize.get({ plain: true });
        user["hash"] = user["PasswordSequelizeObject"]["hash"];
        delete user["PasswordSequelizeObject"];
        return user as UserObject;
    }
}