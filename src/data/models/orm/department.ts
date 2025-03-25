import { Column, CreatedAt, DataType, ForeignKey, IsDate, Model, PrimaryKey, Table } from "sequelize-typescript";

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
    name!: string;
}
