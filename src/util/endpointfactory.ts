import { DepartmentListClassController } from "../controller/deparmentcontroller";
import { UserController } from "../controller/usercontroller";
import { YearReportController } from "../controller/yearreportcontroller";
import { DepartmentDatabaseInteraction } from "../data/interfaces/departmentdatabase";
import { UserDatabase } from "../data/interfaces/userdatabase";
import { YearReportDatabaseInteraction } from "../data/interfaces/yearreportdatabse";
import { MysqlDepartmentObject } from "../data/models/departmentmysql";
import { DepartmentSequelize } from "../data/models/department.sequelize";
import { UserSequelize } from "../data/models/user.sequelize";
import { UserMysql } from "../data/models/usermysql";
import { YearReportSequelize } from "../data/models/yearreport.sequelize";
import { MysqlYearReportObject } from "../data/models/yearreportmysql";
import { DepartmentListService } from "../service/departmentlistservice";
import { UserService } from "../service/userservice";
import { YearReportService } from "../service/yearreportservice";

export class EndpointFactory {
	private static obj: EndpointFactory | null = null;

	private constructor() {}

	/**
	 * This function makes this class a singleton.
	 * @returns The endpointfactory singleton object
	 * @author Finn Tigchelaar
	 */
	public static initializer(): EndpointFactory {
		if (EndpointFactory.obj == null) {
			EndpointFactory.obj = new EndpointFactory();
		}

		return EndpointFactory.obj;
	}

	/**
	 * Creates the user objects for endpoints that uses the user flow.
	 * @returns De usercontroller object.
	 * @author Finn Tigchelaar
	 */
	public createUserEndpoint(): UserController {
		const data: UserDatabase = process.env.DATABASE_TYPE === "sequelize" ? new UserSequelize() : new UserMysql();
		const service: UserService = new UserService(data);
		return new UserController(service);
	}

	/**
	 * @returns New controller of departments
	 * @author Noah Benabdallah
	 */
	public createDepartmentEndpoint(): DepartmentListClassController{
		const data: DepartmentDatabaseInteraction = process.env.DATABASE_TYPE === "sequelize" ? new DepartmentSequelize : new MysqlDepartmentObject();
		const service: DepartmentListService = new DepartmentListService(data);
		return new DepartmentListClassController(service);
	}


	/**
	 * @returns New controller of departments
	 * @author Noah Benabdallah
	 */
	public createYearReportEndpoint(): YearReportController{
		const data: YearReportDatabaseInteraction = process.env.DATABASE_TYPE === "sequelize" ? new YearReportSequelize() : new MysqlYearReportObject();
		const service: YearReportService = new YearReportService(data);
		return new YearReportController(service);
	}
}
