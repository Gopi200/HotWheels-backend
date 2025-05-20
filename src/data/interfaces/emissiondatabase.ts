import { UserEmission } from "../../model/useremission";
import { Result } from "../../util/result";

export interface EmissionDatabase {
	getEmissionByUserYear(email: string, year: number): Promise<Result<UserEmission>>;
	getEmissionTypes(): Promise<Result<string[]>>;
}
