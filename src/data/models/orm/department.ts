import { Column, DataType, HasOne, Model, PrimaryKey, Table } from "sequelize-typescript";
import { UserSequelizeObject } from "./user";

/**
 * ORM department table.
 * @author Finn Tigchelaar
 */
@Table({ tableName: "Department", timestamps: false })
export class DepartmentSequelizeObject extends Model {
	@PrimaryKey
	@Column({
		type: DataType.STRING(45),
		unique: true,
		allowNull: false
	})
	declare public name: string;

	@HasOne(() => UserSequelizeObject)
	declare public User: string;
}
