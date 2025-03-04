import { Column, DataType, Model, PrimaryKey, Table } from "sequelize-typescript";

@Table({ tableName: "_student", timestamps: false })
export class StudentSequelizeObject extends Model {
    @PrimaryKey
    @Column({ type: DataType.INTEGER })
    idstudent!: number;

    @Column({ type: DataType.STRING })
    name!: string;
}
