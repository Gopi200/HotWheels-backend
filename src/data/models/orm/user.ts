import { Column, CreatedAt, DataType, ForeignKey, IsDate, Model, PrimaryKey, Table } from "sequelize-typescript";
import { DepartmentSequelizeObject } from "./department";
import { UserRoleSequelizeObject } from "./userrole";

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
    email!: string;

    @Column({ type: DataType.STRING })
    firstname!: string;

    @Column({ type: DataType.STRING })
    lastname!: string;

    @ForeignKey(() => UserRoleSequelizeObject)
    @Column({ type: DataType.STRING(45) })
    UserRole_name!: string;

    @ForeignKey(() => DepartmentSequelizeObject)
    @Column({ type: DataType.STRING(45) })
    Department_name!: string;
}
