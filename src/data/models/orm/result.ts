import { Column, CreatedAt, DataType, ForeignKey, IsDate, Model, PrimaryKey, Table } from "sequelize-typescript";
import { StudentSequelizeObject } from "./student";

@Table({ tableName: "_result", timestamps: false })
export class ResultSequelizeObject extends Model {
    @PrimaryKey
    @Column({ type: DataType.INTEGER })
    grade!: number;

    @ForeignKey(() => StudentSequelizeObject)
    @Column({ type: DataType.INTEGER })
    idstudent!: number;

    @IsDate
    @CreatedAt
    @Column
    createDate?: Date;
}
