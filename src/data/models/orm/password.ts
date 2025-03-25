import { Column, CreatedAt, DataType, ForeignKey, IsDate, Model, PrimaryKey, Table } from "sequelize-typescript";
import { UserSequelizeObject } from "./user";

/**
 * ORM password table.
 * @author Finn Tigchelaar
 * @export
 * @class PasswordSequelizeObject
 * @extends {Model}
 */
@Table({ tableName: "_password", timestamps: false })
export class PasswordSequelizeObject extends Model {
    @PrimaryKey
    @ForeignKey(() => UserSequelizeObject)
    @Column({ type: DataType.STRING(320) })
    User_email!: string;

    @Column({ type: DataType.STRING(200) })
    hash!: string;
}