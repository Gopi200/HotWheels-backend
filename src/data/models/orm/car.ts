import { AllowNull, BelongsTo, Column, DataType, ForeignKey, HasOne, Model, PrimaryKey, Table } from "sequelize-typescript";
import { UnavailabilitySequelizeObject } from "./unavailability";
import { LocationSequelizeObject } from "./location";
import { CarTypeSequelizeObject } from "./cartype";
import { EmissionTypeSequelizeObject } from "./emissiontype";

/**
 * ORM car table.
 * @author Robin Walthuis
 */
@Table({ tableName: "Car", timestamps: false })
export class CarSequelizeObject extends Model {
    @PrimaryKey
    @Column({ type: DataType.STRING(10) })
    declare public licencePlate: string;

    @ForeignKey(() => LocationSequelizeObject)
    @AllowNull(false)
    @Column({ type: DataType.STRING(50) })
    declare public Location_name: string;

    @BelongsTo(() => LocationSequelizeObject)
    declare public Location: LocationSequelizeObject;

    @ForeignKey(() => EmissionTypeSequelizeObject)
    @AllowNull(false)
    @Column({ type: DataType.STRING(45) })
    declare public EmissionType_name: string;

    @BelongsTo(() => EmissionTypeSequelizeObject)
    declare public EmissionType: string;

    @ForeignKey(() => CarTypeSequelizeObject)
    @AllowNull(false)
    @Column({ type: DataType.STRING(50) })
    declare public CarType_name: string;

    @BelongsTo(() => CarTypeSequelizeObject)
    declare public CarType: CarTypeSequelizeObject;

    @HasOne(() => UnavailabilitySequelizeObject)
    declare public Unavailability: UnavailabilitySequelizeObject;
}
