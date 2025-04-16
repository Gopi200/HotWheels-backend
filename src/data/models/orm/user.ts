import { Column, DataType, ForeignKey, HasMany, HasOne, Model, PrimaryKey, Table } from "sequelize-typescript";
import { DepartmentSequelizeObject } from "./department";
import { UserRoleSequelizeObject } from "./userrole";
import { PasswordSequelizeObject } from "./password";
import { TripSequelizeObject } from "./trip";

/**
 * ORM user table.
 * @author Finn Tigchelaar
 */
@Table({ tableName: "User", timestamps: false })
export class UserSequelizeObject extends Model {
	@PrimaryKey
	@Column({ type: DataType.STRING(320) })
	declare public email: string;

	@Column({ type: DataType.STRING })
	declare public firstName: string;

	@Column({ type: DataType.STRING })
	declare public lastName: string;

	@ForeignKey(() => UserRoleSequelizeObject)
	@Column({ type: DataType.STRING(45) })
	declare public UserRole_name: string;

	@ForeignKey(() => DepartmentSequelizeObject)
	@Column({ type: DataType.STRING(45) })
	declare public Department_name: string;

	@HasOne(() => PasswordSequelizeObject)
	declare public Password: string;

	@HasMany(() => TripSequelizeObject)
	declare public Trip: string;
}
