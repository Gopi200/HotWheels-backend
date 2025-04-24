import { Column, DataType, HasMany, Model, PrimaryKey, Table } from "sequelize-typescript";
import { CarSequelizeObject } from "./car";

/**
 * ORM car type table.
 * @author Robin Walthuis
 */
@Table({ tableName: "CarType", timestamps: false })
export class CarTypeSequelizeObject extends Model {
    @PrimaryKey
    @Column({ type: DataType.STRING(50) })
    declare public name: string;

    @HasMany(() => CarSequelizeObject)
    declare public Car: CarSequelizeObject[];
}
