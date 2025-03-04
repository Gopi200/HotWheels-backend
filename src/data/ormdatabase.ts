import config from "dotenv";
import { Sequelize } from "sequelize-typescript";
import { StudentSequelizeObject } from "./models/orm/student";
import { ResultSequelizeObject } from "./models/orm/result";

export class ORMDatabase {

    private static sequelize: Sequelize | null = null;

    public static getSequilize(): Sequelize | null {
        try {
            if (ORMDatabase.sequelize === null) {
                ORMDatabase.initializeORMDatabase();
            }
        } catch (error) {
            console.log(error);
        }

        return ORMDatabase.sequelize;
    }

    private static initializeORMDatabase(): void {
        try {
            config.config({ path: './config.env' });

            ORMDatabase.sequelize = new Sequelize({
                database: process.env.SCHEMA_RELATIONAL_DB,
                dialect: 'mysql',
                username: process.env.USER_RELATIONAL_DB,
                password: process.env.PASSWORD_RELATIONAL_DB,
                models: [StudentSequelizeObject, ResultSequelizeObject],
                logging: false
            });

        } catch (error) { }
    }
}