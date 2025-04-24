import { Column, DataType, HasMany, Model, PrimaryKey, Table } from "sequelize-typescript";
import { CarSequelizeObject } from "./car";

/**
 * ORM location table.
 * @author Robin Walthuis
 */
@Table({ tableName: "Location", timestamps: false })
export class LocationSequelizeObject extends Model {
    @PrimaryKey
    @Column({ type: DataType.STRING(50) })
    declare public name: string;

    @HasMany(() => CarSequelizeObject)
    declare public Car: CarSequelizeObject[];
}
