import { Column, DataType, HasOne, Model, PrimaryKey, Table } from "sequelize-typescript";
import { UserSequelizeObject } from "./user";

/**
 * ORM department table.
 * @author Finn Tigchelaar
 * @export
 * @class DepartmentSequelizeObject
 * @extends {Model}
 */
@Table({ tableName: "_department", timestamps: false })
export class DepartmentSequelizeObject extends Model {
    @PrimaryKey
    @Column({ type: DataType.STRING(45) })
    declare name: string;

    @HasOne(() => UserSequelizeObject)
    declare _user: string;
}
