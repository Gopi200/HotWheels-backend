import { Column, DataType, ForeignKey, HasMany, HasOne, Model, PrimaryKey, Table } from "sequelize-typescript";
import { DepartmentSequelizeObject } from "./department";
import { UserRoleSequelizeObject } from "./userrole";
import { PasswordSequelizeObject } from "./password";
import { TripSequelizeObject } from "./trip";

/**
 * ORM user table.
 * @author Finn Tigchelaar
 */
@Table({ tableName: "_user", timestamps: false })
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
	// eslint-disable-next-line @typescript-eslint/naming-convention
	declare public UserRole_name: string;

	@ForeignKey(() => DepartmentSequelizeObject)
	@Column({ type: DataType.STRING(45) })
	// eslint-disable-next-line @typescript-eslint/naming-convention
	declare public Department_name: string;

	@HasOne(() => PasswordSequelizeObject)
	// eslint-disable-next-line @typescript-eslint/naming-convention
	declare public Password: string;

	@HasMany(() => TripSequelizeObject)
	// eslint-disable-next-line @typescript-eslint/naming-convention
	declare public Trip: string;

	declare public emission: number;
	declare public something: number;
}
