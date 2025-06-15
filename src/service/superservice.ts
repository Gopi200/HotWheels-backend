import { DatabaseInteraction } from "../data/interfaces/superdatabase";

export abstract class Service<T extends DatabaseInteraction = DatabaseInteraction> {
	public constructor(protected database: T) {}
}
