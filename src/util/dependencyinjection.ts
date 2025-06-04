import { Controller } from "../controller/supercontroller";
import { DatabaseInteraction } from "../data/interfaces/superdatabase";
import { Service } from "../service/superservice";
import { readdirSync } from "fs";

/**
 * A generic type for any constructor.
 * @template T The class that will be constructed.
 * @template U A unpackable containing the argument types of the constructor
 * @author Robin Walthuis
 */
//eslint-disable-next-line @typescript-eslint/no-explicit-any
type constructorType<T = object, U extends unknown[] = any[]> = new (...args: U) => T;

/**
 * A generic type for any decorator
 * @author Robin Walthuis
 */
type decoratorType = (target: constructorType) => void;

const databaseTypes: readonly ["ORM", "SQL"] = ["ORM", "SQL"] as const;

/**
 * A factory for a decorator that registers a service with its dependencies, optionally using namespaces.
 * @param namespaces The namespaces used for filling dependencies that can't automatically be resolved.
 * @returns A decorator.
 * @author Robin Walthuis
 */
export function serviceDecorator(namespaces: string[] = []): decoratorType {
	return (target: constructorType): void => {
		DependencyInjectionContainer.getInstance().registerService(target, namespaces);
	};
}

/**
 * A factory for a decorator that registers a data model.
 * @param namespace The namespace to register this data model under
 * @param databaseType The database type to register this data model under
 * @returns A decorator
 * @author Robin Walthuis
 */
export function dataModelDecorator(namespace: string, databaseType: (typeof databaseTypes)[number]): decoratorType {
	return (target: constructorType) => {
		DependencyInjectionContainer.getInstance().registerDataModel(target, namespace, databaseType);
	};
}

export class DependencyInjectionContainer {
	private databaseConstructors: Record<string, Partial<Record<(typeof databaseTypes)[number], constructorType>>> = {};
	private serviceConstructors: Map<constructorType, (constructorType | string)[]> = new Map<constructorType, constructorType[]>();
	private finalObjects: Map<constructorType<object> | string, object> = new Map<constructorType<object> | string, object>();

	private static instance: DependencyInjectionContainer | null = null;

	private constructor() {}

	/**
	 * Gets the singleton instance of the dependency injection container.
	 * @returns The instance of the singleton.
	 * @author Robin Walthuis
	 */
	public static getInstance(): DependencyInjectionContainer {
		if (this.instance === null) {
			this.instance = new DependencyInjectionContainer();
		}

		return this.instance;
	}

	/**
	 * Registers a service to have its dependencies be injected.
	 * @param target The constructor of the service to be registered.
	 * @param namespace The namespaces used for filling dependencies that can't automatically be resolved.
	 * @author Robin Walthuis
	 */
	public registerService(target: constructorType, namespace: string[]): void {
		const dependencies: unknown[] = Reflect.getMetadata("design:paramtypes", target);
		let namespaceIteration: number = -1;
		const parsedDependencies: (string | constructorType)[] = dependencies.map((dependency) => {
			if (typeof dependency !== "function" || dependency.name === "Object") {
				namespaceIteration++;
				return namespace[namespaceIteration];
			} else {
				return dependency as constructorType;
			}
		});
		this.serviceConstructors.set(target, parsedDependencies);
	}

	/**
	 * Registers a datamodel to be injected.
	 * @param datamodel The constructor of the database to be registered.
	 * @param namespace The namespace to register this data model under
	 * @param databaseType The database type to register this data model under
	 * @author Robin Walthuis
	 */
	public registerDataModel(datamodel: constructorType, namespace: string, databaseType: (typeof databaseTypes)[number]): void {
		if (!this.databaseConstructors[namespace]) {
			this.databaseConstructors[namespace] = {};
		}

		this.databaseConstructors[namespace][databaseType] = datamodel;
	}

	/**
	 * Imports all files from a directory, used to register data models.
	 * @param dir The directory to import from
	 * @author Robin Walthuis
	 */
	public async importDataModels(dir: string): Promise<void> {
		const files: string[] = readdirSync(dir);
		await Promise.all(
			files.map((file) => {
				return this.importFile(file);
			})
		);
	}

	/**
	 * Imports a file by file name.
	 * @param fileName The name of the file to be imported.
	 * @author Robin Walthuis
	 */
	private async importFile(fileName: string): Promise<void> {
		if (fileName.endsWith(".ts")) {
			await import("../data/models/" + fileName);
		}
	}

	/**
	 * Sorts all class constructors and namespaces in topological order.
	 * @returns All class constructors and namespaces sorted in topological order.
	 * @author Robin Walthuis
	 */
	private getDependencyOrder(): (string | constructorType)[] {
		const dependencyOrder: (string | constructorType)[] = [];

		this.serviceConstructors.forEach((dependencies, key) => {
			let minPos: number = dependencyOrder.length;
			minPos = Math.min(
				...dependencies.map((dependency) => {
					return dependencyOrder.indexOf(dependency);
				})
			);

			if (minPos === -1) {
				minPos++;
			}

			dependencyOrder.splice(minPos, 0, key);
		});

		return dependencyOrder.concat(Object.keys(this.databaseConstructors)).reverse();
	}

	/**
	 * Constructs all registered controllers, services and data models.
	 * @author Robin Walthuis
	 */
	public async initialize(): Promise<void> {
		this.createFinalObjects(this.getDependencyOrder());
	}

	/**
	 * Creates final objects in the specified order.
	 * @param dependencyOrder The order dependencies should be constructed in.
	 * @author Robin Walthuis
	 */
	private createFinalObjects(dependencyOrder: (string | constructorType)[]): void {
		for (let i: number = 0; i < dependencyOrder.length; i++) {
			const key: constructorType | string = dependencyOrder[i];

			if (this.finalObjects.get(key)) {
				continue;
			} else if (typeof key === "string") {
				this.createDatamodelFinalObject(key);
			} else {
				this.createClassFinalObject(key);
			}
		}
	}

	/**
	 * Creates a final object from a data model namespace.
	 * @param key The namespace of the data model.
	 * @author Robin Walthuis
	 */
	private createDatamodelFinalObject(key: string): void {
		const databaseType: (typeof databaseTypes)[number] = process.env.DATABASE_TYPE === "sequelize" ? databaseTypes[0] : databaseTypes[1];
		const datamodelConstructor: constructorType<DatabaseInteraction, []> | undefined = this.databaseConstructors[key][databaseType];

		if (!datamodelConstructor) {
			throw new Error(`${key} ${databaseType} data model not registered`);
		}

		this.finalObjects.set(key, new datamodelConstructor());
	}

	/**
	 * Creates a final object from a class constructor.
	 * @param key The constructor of the class to be instantiated.
	 * @author Robin Walthuis
	 */
	private createClassFinalObject(key: constructorType): void {
		const dependencies: (string | constructorType)[] = this.serviceConstructors.get(key) as (string | constructorType)[];

		const finalObject: object = new key(
			...dependencies.map((dependencyKey) => {
				const dependency: object | undefined = this.finalObjects.get(dependencyKey);

				if (!dependency) {
					throw new Error(`Dependency ${dependencyKey} does not exist`);
				}

				return dependency;
			})
		);

		this.finalObjects.set(key, finalObject);
	}

	/**
	 * Gets a registered controller.
	 * @param constructor The constructor of the controller to be retrieved.
	 * @returns The controller that was requested.
	 * @author Robin Walthuis
	 */
	public getController<T extends Controller<U>, U extends Service>(constructor: constructorType<T, [U]>): T {
		return this.finalObjects.get(constructor) as T;
	}

	/**
	 * Provides a premade object as an injectable.
	 * @param key The constructor or namespace of the object.
	 * @param obj The object itself.
	 * @author Robin Walthuis
	 */
	public provideInjectable(key: constructorType | string, obj: object): void {
		this.finalObjects.set(key, obj);
	}
}
