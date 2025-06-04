import { DatabaseInteraction } from "../data/interfaces/superdatabase";

//TODO Restrict to to be a data model
export abstract class Service<T extends DatabaseInteraction = DatabaseInteraction> {
	public constructor(protected database: T) {}
}
