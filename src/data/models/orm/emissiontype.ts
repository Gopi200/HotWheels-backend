import { Column, DataType, HasMany, Model, PrimaryKey, Table } from "sequelize-typescript";
import { TripSequelizeObject } from "./trip";

/**
 * ORM EmissionType table.
 * @author Robin Walthuis
 */
@Table({ tableName: "_emissiontype", timestamps: false })
export class EmissionTypeSequelizeObject extends Model {
	@PrimaryKey
	@Column({ type: DataType.STRING(45) })
	declare public name: string;

	@Column({ type: DataType.INTEGER })
	declare public emission: number;

	@HasMany(() => TripSequelizeObject)
	// eslint-disable-next-line @typescript-eslint/naming-convention
	declare public Trip: TripSequelizeObject[];
}
