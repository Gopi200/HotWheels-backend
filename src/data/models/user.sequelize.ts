import { UserSequelizeObject } from "./orm/user";
import { PasswordSequelizeObject } from "./orm/password";
import { UserData } from "../../model/userdata";
import { UserCount, UserObject } from "../../util/jsonobjects";
import { Err, Ok, Result } from "../../util/result";
import { UserDatabase } from "../interfaces/userdatabase";
import { col } from "sequelize";

/**
 * The sequelize class for users.
 * @author Finn Tigchelaar
 */
export class UserSequilize implements UserDatabase {
    public constructor() { }

    /**
     * Function to get the data of a user.
     * @param email The email of the user being requested from the database
     * @returns A result containing user data
     * @author Finn Tigchelaar
     */
    public async getUserByEmail(email: string): Promise<Result<UserData>> {
        const userSequelize: UserSequelizeObject | null = await UserSequelizeObject.findOne({
            include: [
                {
                    model: PasswordSequelizeObject,
                    attributes: [],
                    as: "Password"
                }
            ],
            where: {
                email: email
            },
            attributes: [[col("Password.hash"), "hash"], "email", "firstName", "lastName", ["UserRole_name", "role"], ["Department_name", "department"]]
        });

        if (userSequelize) {
            const user: UserObject = userSequelize.get();
            const result: UserData = new UserData(user.email, user.hash, user.role);
            return new Ok(result);
        }

        return new Err(401, "Invalid email/password");
    }
}
