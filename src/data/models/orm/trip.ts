import { BelongsTo, Column, DataType, ForeignKey, Model, PrimaryKey, Table } from "sequelize-typescript";
import { UserSequelizeObject } from "./user";
import { EmissionTypeSequelizeObject } from "./emissiontype";

/**
 * ORM department table.
 * @author Finn Tigchelaar
 */
@Table({ tableName: "_trip", timestamps: false })
export class TripSequelizeObject extends Model {
	@Column({ type: DataType.INTEGER })
	declare public distance: number;

	@PrimaryKey
	@Column({ type: DataType.TINYINT })
	declare public business: number;

	@ForeignKey(() => EmissionTypeSequelizeObject)
	@Column({ type: DataType.STRING(45) })
	// eslint-disable-next-line @typescript-eslint/naming-convention
	declare public EmissionType_name: string;

	@BelongsTo(() => EmissionTypeSequelizeObject)
	// eslint-disable-next-line @typescript-eslint/naming-convention
	declare public EmissionType: string;

	@PrimaryKey
	@ForeignKey(() => UserSequelizeObject)
	@Column({ type: DataType.STRING(320) })
	// eslint-disable-next-line @typescript-eslint/naming-convention
	declare public User_email: string;

	@BelongsTo(() => UserSequelizeObject)
	// eslint-disable-next-line @typescript-eslint/naming-convention
	declare public User: string;

	@PrimaryKey
	@Column({ type: DataType.DATE })
	declare public date: Date;
}
