import { AllowNull, BelongsTo, Column, DataType, ForeignKey, Model, PrimaryKey, Table } from "sequelize-typescript";
import { UserSequelizeObject } from "./user";
import { CarSequelizeObject } from "./car";

/**
 * ORM rental table.
 * @author Robin Walthuis
 */
@Table({ tableName: "Rental", timestamps: false })
export class RentalSequelizeObject extends Model {
    @PrimaryKey
    @ForeignKey(() => CarSequelizeObject)
    @Column({ type: DataType.STRING(10) })
    declare public Car_licencePlate: string;

    @BelongsTo(() => CarSequelizeObject)
    declare public Car: CarSequelizeObject;

    @PrimaryKey
    @Column({ type: DataType.DATEONLY })
    declare public startDate: Date;

    @AllowNull(false)
    @Column({ type: DataType.DATEONLY })
    declare public endDate: Date;

    @ForeignKey(() => UserSequelizeObject)
    @AllowNull(false)
	@Column({ type: DataType.STRING(320) })
	declare public User_email: string;

	@BelongsTo(() => UserSequelizeObject)
	declare public User: UserSequelizeObject;

    @AllowNull(false)
    @Column({ type: DataType.BOOLEAN })
    declare public approved: number;
}
