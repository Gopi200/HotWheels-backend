import { AllowNull, BelongsTo, Column, DataType, ForeignKey, Model, PrimaryKey, Table } from "sequelize-typescript";
import { CarSequelizeObject } from "./car";

/**
 * ORM unavailability table.
 * @author Robin Walthuis
 */
@Table({ tableName: "Unavailability", timestamps: false })
export class UnavailabilitySequelizeObject extends Model {
    @PrimaryKey
    @ForeignKey(() => CarSequelizeObject)
    @Column({ type: DataType.STRING(10) })
    declare public Car_licencePlate: string;

    @BelongsTo(() => CarSequelizeObject)
    declare public Car: CarSequelizeObject;

    @AllowNull(false)
    @Column({ type: DataType.DATEONLY })
    declare public startDate: Date;

    @AllowNull(false)
    @Column({ type: DataType.DATEONLY })
    declare public endDate: Date;
}
