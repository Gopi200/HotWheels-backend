import { UserData } from "../model/userdata";
import { UserObject } from "./jsonobjects";

/**
 * Is a singleton for to set the data in an object.
 * @author Finn Tigchelaar
 * @export
 * @class SingletonUser
 */
export class SingletonUser {

    private static obj: SingletonUser | null = null;

    private constructor() { }

    /**
     * This function makes this class a singleton.
     * @author Finn Tigchelaar
     * @static
     * @return {*}  {SingletonUser}
     * @memberof SingletonUser
     */
    public static initializer(): SingletonUser {
        if (SingletonUser.obj == null) {
            SingletonUser.obj = new SingletonUser();
        }
        return SingletonUser.obj;
    }

    /**
     * Takes the data from the database and sets it in an object.
     * @author Finn Tigchelaar 
     * @param {UserObject} userDatabaseRow
     * @return {*}  {UserData}
     * @memberof SingletonUser
     */
    public createUser(userDatabaseRow: UserObject): UserData {
        let returnValue: UserData = new UserData(userDatabaseRow.email, userDatabaseRow.hash, userDatabaseRow.UserRole_name);
        return returnValue;
    }
}