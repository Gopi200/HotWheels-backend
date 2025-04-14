/* eslint-disable @typescript-eslint/typedef */
/* eslint-disable @typescript-eslint/naming-convention */
import { RelationalDatabase } from "../relationaldatabase";
import { YearReportDatabaseInteraction } from "../interfaces/yearreportdatabse";
import { YearReportResponseData, YearReportEmissionData } from "../../model/yearreport";
import { Pool, RowDataPacket } from "mysql2";
import { Err, Ok, Result } from "../../util/result";

export class MysqlYearReportObject implements YearReportDatabaseInteraction {
    public constructor() {
    }

    /**
     * @returns report as YearreportResponseData
     * @author Noah Benabdallah
     */
    public async getYearReport(): Promise<Result<YearReportResponseData>> {
        const pool: Pool = RelationalDatabase.getPool() as Pool;

        const [results] = await pool.promise().query<RowDataPacket[][]>(`SELECT name, SUM(distance) as totalDistance, business FROM EmissionType LEFT JOIN Trip ON EmissionType_name = name GROUP BY name, business;
        SELECT SUM(distance*emission)/1.07 AS totalEmission 
        FROM EmissionType 
        JOIN Trip ON EmissionType_name = name;
    `);

        const distances: { name: string, totalDistance: string, business: number }[] = results[0] as { name: string, totalDistance: string, business: number }[];

        const businessVehicles: Record<string, number> = {};
        const commutingVehicles: Record<string, number> = {};

        distances.forEach((distance) => {
            if (distance.business === 1) {
                if (!distances.filter((distance2) => { return distance2.name === distance.name && distance2.business === 1 - distance.business; })[0]) { commutingVehicles[distance.name] = 0; }
                
                businessVehicles[distance.name] = +distance.totalDistance;
            } else if (distance.business === null) {
                businessVehicles[distance.name] = +distance.totalDistance; commutingVehicles[distance.name] = +distance.totalDistance; 
            } else {
                if (!distances.filter((distance2) => { return distance2.name === distance.name && distance2.business === 1 - distance.business; })[0]) { businessVehicles[distance.name] = 0; }

                commutingVehicles[distance.name] = +distance.totalDistance;
             }
        });

        const yearReportResponseData = new YearReportResponseData(businessVehicles, commutingVehicles, results[1][0] as YearReportEmissionData);

        return new Ok(yearReportResponseData);










        //     const [tripRows, emissionRows] = results;
        //     const totalEmission: YearReportEmissionData = emissionRows[0]?.totalEmission ?? 0;
        //     const business: VehicleColumn = initializeVehicleColumn();
        //     const commuting: VehicleColumn = initializeVehicleColumn();

        //     const nameToVehicleMapping: Record<string, { category: keyof VehicleColumn, type?: string }> = {
        //         "Auto benzine": { category: "car", type: "benzine" },
        //         "Auto diesel": { category: "car", type: "diesel" },
        //         "Auto plug-in hybride": { category: "car", type: "hybrid" },
        //         "Auto 100% elektrisch": { category: "car", type: "electric" },
        //         "Auto andere brandstoffen": { category: "car", type: "other" },
        //         "Auto LPG": { category: "car", type: "other" },
        //         "Auto aardgas/ CNG": { category: "car", type: "other" },
        //         "Auto E85": { category: "car", type: "other" },
        //         "Auto HVO20/HVO30": { category: "car", type: "other" },
        //         "Auto HVO100": { category: "car", type: "other" },
        //         "Auto bio-CNG": { category: "car", type: "other" },

        //         "Motorfiets benzine of diesel": { category: "motor", type: "benzine" },
        //         "Motorfiets 100% electrisch": { category: "motor", type: "electric" },

        //         "Bromfiets of scooter benzine": { category: "scooter", type: "benzine" },
        //         "Bromfiets of scooter 100% elektrisch": { category: "scooter", type: "electric" },

        //         "(e-)Fietsen": { category: "bike" },
        //         "Openbaar vervoer": { category: "publicTransport" }
        //     };

        //     /**
        //      * @returns Vehicle objects
        //      * @author Noah Benabdallah
        //      */
        //     function initializeVehicleColumn(): VehicleColumn {
        //         return {
        //             car: { benzine: 0, diesel: 0, hybrid: 0, electric: 0, other: 0 },
        //             motor: { benzine: 0, electric: 0 },
        //             scooter: { benzine: 0, electric: 0 },
        //             bike: 0,
        //             publicTransport: 0
        //         };
        //     }

        //     for (const row of tripRows) {
        //         const distance = row.totalDistance ?? 0;
        //         const name = row.name;
        //         const isBusiness = row.business === 1;
        //         const mapping: { category: keyof VehicleColumn; type?: string; } = nameToVehicleMapping[name];

        //         if (!mapping) {
        //             continue;
        //          }

        //         const target = isBusiness ? business : commuting;

        //         if (mapping.category === "car") {
        //             // Controleer of de type al bestaat
        //             if (mapping.type) {
        //                 (target[mapping.category] as Car)[mapping.type as keyof Car] += distance;
        //             }
        //         } else if (mapping.category === "motor" || mapping.category === "scooter") {
        //             // Controleer of de type al bestaat
        //             if (mapping.type) {
        //                 (target[mapping.category] as Vehicle)[mapping.type as keyof Vehicle] += distance;
        //             }
        //         } else {
        //             // Dit is voor de bike of public transport, dus alleen toevoegen
        //             target[mapping.category] += distance;
        //         }
        //     }

        //     const report = new YearReportResponseData(business, commuting, totalEmission);
        //     return new Ok(report);

        // }
    };
}
