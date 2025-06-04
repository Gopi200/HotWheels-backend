import { UserEmission } from "../../model/useremission";
import { Result } from "../../util/result";
import { DatabaseInteraction } from "./superdatabase";

export interface EmissionDatabase extends DatabaseInteraction {
	getEmissionByUserYear(email: string, year: number): Promise<Result<UserEmission>>;
	getEmissionTypes(): Promise<Result<string[]>>;
}
