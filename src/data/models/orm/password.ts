import { BelongsTo, Column, DataType, ForeignKey, Model, PrimaryKey, Table } from "sequelize-typescript";
import { UserSequelizeObject } from "./user";

/**
 * ORM password table.
 * @author Finn Tigchelaar
 */
@Table({ tableName: "_password", timestamps: false })
export class PasswordSequelizeObject extends Model {
	@PrimaryKey
	@ForeignKey(() => UserSequelizeObject)
	@Column({ type: DataType.STRING(320) })
	// eslint-disable-next-line @typescript-eslint/naming-convention
	declare public User_email: string;

	@BelongsTo(() => UserSequelizeObject)
	// eslint-disable-next-line @typescript-eslint/naming-convention
	declare public User: UserSequelizeObject;

	@Column({ type: DataType.STRING(200) })
	declare public hash: string;
}
