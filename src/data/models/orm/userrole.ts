import { Column, CreatedAt, DataType, ForeignKey, IsDate, Model, PrimaryKey, Table } from "sequelize-typescript";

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
    name!: string;
}