import { Column, DataType, ForeignKey, HasOne, Model, PrimaryKey, Table } from "sequelize-typescript";
import { DepartmentSequelizeObject } from "./department";
import { UserRoleSequelizeObject } from "./userrole";
import { PasswordSequelizeObject } from "./password";

/**
 * ORM user table.
 * @author Finn Tigchelaar
 * @export
 * @class UserSequelizeObject
 * @extends {Model}
 */
@Table({ tableName: "_user", timestamps: false })
export class UserSequelizeObject extends Model {
    @PrimaryKey
    @Column({ type: DataType.STRING(320) })
    declare email: string;

    @Column({ type: DataType.STRING })
    declare firstname: string;

    @Column({ type: DataType.STRING })
    declare lastname: string;

    @ForeignKey(() => UserRoleSequelizeObject)
    @Column({ type: DataType.STRING(45) })
    declare UserRole_name: string;

    @ForeignKey(() => DepartmentSequelizeObject)
    @Column({ type: DataType.STRING(45) })
    declare Department_name: string;

    @HasOne(() => PasswordSequelizeObject)
    declare _password: string;
}
