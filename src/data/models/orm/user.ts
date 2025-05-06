import { AllowNull, BelongsTo, Column, DataType, Default, ForeignKey, HasMany, HasOne, Model, PrimaryKey, Table } from "sequelize-typescript";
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

	@AllowNull(false)
	@Column({ type: DataType.STRING(100) })
	declare public firstName: string;

	@AllowNull(false)
	@Column({ type: DataType.STRING(100) })
	declare public lastName: string;

	@ForeignKey(() => UserRoleSequelizeObject)
	@AllowNull(false)
	@Default("MEDEWERKER")
	@Column({ type: DataType.STRING(45) })
	declare public UserRole_name: string;

	@BelongsTo(() => UserRoleSequelizeObject)
	declare public UserRole: UserRoleSequelizeObject;

	@ForeignKey(() => DepartmentSequelizeObject)
	@AllowNull(false)
	@Column({ type: DataType.STRING(45) })
	declare public Department_name: string;

	@BelongsTo(() => DepartmentSequelizeObject)
	declare public Department: DepartmentSequelizeObject;

	@HasOne(() => PasswordSequelizeObject)
	declare public Password: PasswordSequelizeObject;

	@HasMany(() => TripSequelizeObject)
	declare public Trip: TripSequelizeObject[];
}
