import { Column, DataType, HasOne, Model, PrimaryKey, Table } from "sequelize-typescript";
import { UserSequelizeObject } from "./user";

/**
 * ORM userrole table.
 * @author Finn Tigchelaar
 * @export
 * @class UserRoleSequelizeObject
 * @extends {Model}
 */
@Table({ tableName: "_userrole", timestamps: false })
export class UserRoleSequelizeObject extends Model {
    @PrimaryKey
    @Column({ type: DataType.STRING(45) })
    declare name: string;

    @HasOne(() => UserSequelizeObject)
    declare _user: string;
}