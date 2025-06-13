import config from "dotenv";
import { Sequelize } from "sequelize-typescript";
import { UserRoleSequelizeObject } from "./models/orm/userrole";
import { UserSequelizeObject } from "./models/orm/user";
import { DepartmentSequelizeObject } from "./models/orm/department";
import { PasswordSequelizeObject } from "./models/orm/password";
import { TripSequelizeObject } from "./models/orm/trip";
import { EmissionTypeSequelizeObject } from "./models/orm/emissiontype";
import { CarSequelizeObject } from "./models/orm/car";
import { CarTypeSequelizeObject } from "./models/orm/cartype";
import { LocationSequelizeObject } from "./models/orm/location";
import { RentalSequelizeObject } from "./models/orm/rental";
import { UnavailabilitySequelizeObject } from "./models/orm/unavailability";

export class SequelizeDatabase {
	private static sequelize: Sequelize | null = null;

	/**
	 * Gets the sequelize database singleton object.
	 * @returns The sequelize database object.
	 * @author Martijn Thorig
	 */
	public static getSequelize(): Sequelize | null {
		try {
			if (SequelizeDatabase.sequelize === null) {
				SequelizeDatabase.initializeSequelizeDatabase();
			}
		} catch (error) {
			console.log(error);
		}

		return SequelizeDatabase.sequelize;
	}

	/**
	 * Initializes the sequelize database.
	 * @author Martijn Thorig
	 */
	private static initializeSequelizeDatabase(): void {
		try {
			config.config({ path: "./config.env" });

			SequelizeDatabase.sequelize = new Sequelize({
				database: process.env.SCHEMA_ORM_DB,
				dialect: "mysql",
				dialectOptions: {
					//eslint-disable-next-line @typescript-eslint/naming-convention
					useUTC: false
				},
				timezone: "+02:00",
				username: process.env.USER_RELATIONAL_DB,
				password: process.env.PASSWORD_RELATIONAL_DB,
				models: [
					UserRoleSequelizeObject,
					UserSequelizeObject,
					DepartmentSequelizeObject,
					PasswordSequelizeObject,
					TripSequelizeObject,
					EmissionTypeSequelizeObject,
					CarSequelizeObject,
					CarTypeSequelizeObject,
					LocationSequelizeObject,
					RentalSequelizeObject,
					UnavailabilitySequelizeObject
				],
				logging: false
			});
		} catch (error) {
			console.error(error);
		}
	}
}
