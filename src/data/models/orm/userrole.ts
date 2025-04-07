import { Column, DataType, HasOne, Model, PrimaryKey, Table } from "sequelize-typescript";
import { UserSequelizeObject } from "./user";

/**
 * ORM userrole table.
 * @author Finn Tigchelaar
 */
@Table({ tableName: "_userrole", timestamps: false })
export class UserRoleSequelizeObject extends Model {
	@PrimaryKey
	@Column({ type: DataType.STRING(45) })
	declare public name: string;

	@HasOne(() => UserSequelizeObject)
	// eslint-disable-next-line @typescript-eslint/naming-convention
	declare public User: string;
}
