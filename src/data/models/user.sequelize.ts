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
            const result: UserData = new UserData(user.email, user.hash, user.UserRole_name);
            return new Ok(result);
        }

        return new Err(401, "Invalid email/password");
    }

    public async getUsers(offset: number): Promise<Result<UserData[]>> {
        try {
            UserSequelizeObject.hasOne(PasswordSequelizeObject, { foreignKey: 'User_email' });
            PasswordSequelizeObject.belongsTo(UserSequelizeObject, { foreignKey: 'User_email' });

            const userSequelize = await UserSequelizeObject.findAll({
                include: [{
                    model: PasswordSequelizeObject,
                    attributes: [],
                    as: '_password'
                }],
                order: [
                    ['lastName', 'ASC'],
                    ['firstName', 'ASC']
                ],
                attributes: {
                    include: [[col("_password.hash"), "hash"]]
                },
                limit: 50,
                offset: offset,
            });

            if (userSequelize) {
                const user: UserObject[] = userSequelize.map(user => user.get());
                return new Ok((user).map((user) => { return new UserData(user.email, user.hash, user.UserRole_name, user.firstName, user.lastName, user.Department_name); }));
            }
            return new Err(401, "Invalid email/password");
        } catch (error) {
            return new Err(500, "Internal server error");
        }
    }

    public async getUsersAmount(): Promise<Result<UserCount>> {
        const count = await UserSequelizeObject.count({
            col: 'email'
        });
        const userCount: UserCount = { count };
        return new Ok(userCount);
    }
}