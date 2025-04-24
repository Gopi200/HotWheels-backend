import { AllowNull, Column, DataType, HasMany, Model, PrimaryKey, Table } from "sequelize-typescript";
import { TripSequelizeObject } from "./trip";
import { CarSequelizeObject } from "./car";

/**
 * ORM EmissionType table.
 * @author Robin Walthuis
 */
@Table({ tableName: "EmissionType", timestamps: false })
export class EmissionTypeSequelizeObject extends Model {
	@PrimaryKey
	@Column({ type: DataType.STRING(45) })
	declare public name: string;

	@AllowNull(false)
	@Column({ type: DataType.INTEGER })
	declare public emission: number;

	@HasMany(() => TripSequelizeObject)
	declare public Trip: TripSequelizeObject[];

	@HasMany(() => CarSequelizeObject)
	declare public Car: CarSequelizeObject[];
}
