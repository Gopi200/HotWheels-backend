import { AllowNull, BelongsTo, Column, DataType, ForeignKey, Model, PrimaryKey, Table } from "sequelize-typescript";
import { UserSequelizeObject } from "./user";
import { EmissionTypeSequelizeObject } from "./emissiontype";
import { CarSequelizeObject } from "./car";

/**
 * ORM Trip table.
 * @author Robin Walthuis
 */
@Table({ tableName: "Trip", timestamps: false })
export class TripSequelizeObject extends Model {
	@AllowNull(false)
	@Column({ type: DataType.INTEGER })
	declare public distance: number;

	@PrimaryKey
	@Column({ type: DataType.BOOLEAN })
	declare public business: number;

	@ForeignKey(() => EmissionTypeSequelizeObject)
	@Column({ type: DataType.STRING(45) })
	declare public EmissionType_name: string;

	@BelongsTo(() => EmissionTypeSequelizeObject)
	declare public EmissionType: EmissionTypeSequelizeObject;

	@PrimaryKey
	@ForeignKey(() => UserSequelizeObject)
	@Column({ type: DataType.STRING(320) })
	declare public User_email: string;

	@BelongsTo(() => UserSequelizeObject)
	declare public User: UserSequelizeObject;

	@PrimaryKey
	@Column({ type: DataType.DATEONLY })
	declare public date: Date;

	@ForeignKey(() => CarSequelizeObject)
	@Column({ type: DataType.STRING(10) })
	declare public Car_licencePlate: string;

	@BelongsTo(() => CarSequelizeObject)
	declare public Car: CarSequelizeObject;
}
