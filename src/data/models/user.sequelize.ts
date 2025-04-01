import { UserSequelizeObject } from "./orm/user";
import { PasswordSequelizeObject } from "./orm/password";
import { UserData } from "../../model/userdata";
import { UserObject } from "../../util/jsonobjects";
import { Err, Ok, Result } from "../../util/result";
import { UserDatabase } from "../interfaces/userdatabase";
import { col } from "sequelize";

/**
 * The sequelize class for users.
 * @author Finn Tigchelaar
 * @export
 * @class UserSequilize
 * @implements {UserDatabase}
 */
export class UserSequilize implements UserDatabase {

    constructor() { }

    /**
     * Function to get the data of a user.
     * @author Finn Tigchelaar
     * @param {string} email
     * @return {*}  {Promise<Result<UserData>>}
     * @memberof UserSequilize
     */
    public async readUser(email: string): Promise<Result<UserData>> {
        const userSequelize = await UserSequelizeObject.findOne({
            include: [{
                model: PasswordSequelizeObject,
                attributes: [],
                as: '_password'
            }],
            where: {
                email: email
            },
            attributes: {
                include: [[col("_password.hash"), "hash"]]
            }
        });

        if (userSequelize) {
            const user: UserObject = userSequelize.get();
            const result: UserData = new UserData(user.email, user.hash, user.UserRole_name);
            return new Ok(result);
        }
        return new Err(401, "Invalid email/password");
    }
}