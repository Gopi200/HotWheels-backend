import { Pool, ResultSetHeader, RowDataPacket } from "mysql2";
import { RelationalDatabase } from "../relationaldatabase";
import { Ok, Result } from "../../util/result";

export class TripMySql {
  public constructor() {}

  public async createTrip(
    email: string,
    date: number,
    distance: number,
    business: boolean,
    emissionType: string
  ): Promise<Result> {
    const pool: Pool = RelationalDatabase.getPool() as Pool;

    const [results] = await pool
      .promise()
      .execute<ResultSetHeader>(
        "INSERT INTO Trip (distance, business, EmissionType_name, User_email, date) VALUES (?, ?, ?, ?, FROM_UNIXTIME(?));",
        [
          distance.toString(),
          (+business).toString(),
          emissionType,
          email,
          date.toString(),
        ]
      );
    return new Ok();
  }
}
