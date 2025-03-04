//Code uitvoeren op de terminal: npx ts-node ./src/model/duck.ts

//#region design-pattern001
abstract class Duck {

    public constructor(private duckType: string) {
    }

    public quack(): void {
        console.log("%s is quacking", this.duckType);
    }

    public swim(): void {
        console.log("%s swims.", this.duckType);
    }

    public abstract display(): void;

    public fly(): void {
        console.log("%s is flying", this.duckType);
    }
}

function initDuck() {
    // const duck: Duck = new Duck("Duck"); //ERROR!!!
}

//#endregion

//#region design-pattern002
class MallardDuck extends Duck {
    public display(): void {
        console.log("This is a Mallard Duck.");
    }
}

class RedheadDuck extends Duck {
    public display(): void {
        console.log("This is a Red head Duck.");
    }
}

class RubberDuck extends Duck {
    public display(): void {
        console.log("This is a Rubber Duck for in the bathtub.");
    }

    public quack(): void {
        console.log("This duck Squeaks");
    }

    public swim(): void {
        console.log("Floats");
    }

    public fly(): void {
        console.log("thrown in bath");
    }
}

function initDucks() {
    const mallardDuck: Duck = new MallardDuck("Mallard duck");
    const redheadDuck: Duck = new RedheadDuck("Redhead duck");
    const rubberDuck: Duck = new RubberDuck("Rubber duck");

    console.log("initDucks");

    callDuckFunctions(mallardDuck);
    callDuckFunctions(redheadDuck);
    callDuckFunctions(rubberDuck);
}

function callDuckFunctions(duck: Duck) {
    duck.display();
    duck.fly();
    duck.quack();
    duck.swim();
}

// initDucks();

//#endregion

//#region design-pattern003
class WoodenDuck extends Duck {
    public display(): void {
        console.log("This is a Wooden Duck for hunting.");
    }

    public quack(): void {
        throw new Error("Wooden duck doesn't quack.");
    }

    public swim(): void {
        console.log("Wooden duck floats.");
    }

    public fly(): void {
        throw new Error("Wooden duck doesn't fly, must be thrown.");
    }
}

function initWoodenDuck() {
    const woodenDuck: Duck = new WoodenDuck("Wooden duck");
    try {
        console.log("initWoodenDuck");

        callDuckFunctions(woodenDuck);
    } catch (error) {
        console.log((error as Error).message);
    }
}

// initWoodenDuck();

//#endregion

//#region design-pattern005
interface FlyBehaviour {
    fly(duckType: String): void;
}

class FlyWithWings implements FlyBehaviour {
    fly(duckType: String): void {
        console.log("%s flies with wings!!!", duckType);
    }

}

class FlyNoWay implements FlyBehaviour {
    fly(duckType: String): void {
        console.log("%s can't fly!!!", duckType);
    }

}

class RocketedPoweredFly implements FlyBehaviour {
    fly(duckType: String): void {
        console.log("%s flies with ROCKET POWER!!!", duckType);
    }

}

abstract class QuackBehaviour {
    public abstract quack(duckType: String): void;
}

class Quack extends QuackBehaviour {
    public quack(duckType: String): void {
        console.log("%s quacks!!!", duckType);
    }
}

class Squeak extends QuackBehaviour {
    public quack(duckType: String): void {
        console.log("%s squeaks!!!", duckType);
    }
}

class MuteQuack extends QuackBehaviour {
    public quack(duckType: String): void {
        console.log("%s can't quack!!!", duckType);
    }
}

//#endregion

//#region design-pattern006
abstract class DuckRefactored {
    protected quackBehaviour: QuackBehaviour;
    protected flyBehaviour: FlyBehaviour;

    public constructor(private duckType: string) {
        this.quackBehaviour = new Quack();
        this.flyBehaviour = new FlyWithWings();
    }

    public quack(): void {
        this.quackBehaviour.quack(this.duckType);
    }

    public swim(): void {
        console.log("%s swims.", this.duckType);
    }

    public abstract display(): void;

    public fly(): void {
        this.flyBehaviour.fly(this.duckType);
    }
}

class MallardDuckRefactored extends DuckRefactored {
    public constructor() {
        super("Mallard duck");
    }

    public display(): void {
        console.log("This is a Mallard Duck.");
    }
}

class RedheadDuckRefactored extends DuckRefactored {
    public constructor() {
        super("Redhead duck");
    }

    public display(): void {
        console.log("This is a Red head Duck.");
    }
}

class RubberDuckRefactored extends DuckRefactored {
    public constructor() {
        super("Rubber duck");
        this.flyBehaviour = new FlyNoWay();
        this.quackBehaviour = new Squeak();
    }

    public display(): void {
        console.log("This is a Rubber Duck for in the bathtub.");
    }
}

class WoodenDuckRefactored extends DuckRefactored {
    public constructor() {
        super("Wooden duck");
        this.flyBehaviour = new FlyNoWay();
        this.quackBehaviour = new MuteQuack();
    }

    public display(): void {
        console.log("This is a Wooden Duck for hunting.");
    }
}

class RocketPoweredMallardDuckRefactored extends DuckRefactored {
    public constructor() {
        super("Rocket Powered Mallard duck");
        this.flyBehaviour = new RocketedPoweredFly();
    }

    public display(): void {
        console.log("This is a Rocket Powered Mallard Duck.");
    }
}

function initRefactoredDucks() {
    const mallardDuck: DuckRefactored = new MallardDuckRefactored();
    const redheadDuck: DuckRefactored = new RedheadDuckRefactored();
    const rubberDuck: DuckRefactored = new RubberDuckRefactored();

    const woodenDuck: DuckRefactored = new WoodenDuckRefactored();
    const rocketPoweredDuck: DuckRefactored = new RocketPoweredMallardDuckRefactored();

    console.log("initRefactoredDucks");

    callRefactoredDuckFunctions(mallardDuck);
    callRefactoredDuckFunctions(redheadDuck);
    callRefactoredDuckFunctions(rubberDuck);
    callRefactoredDuckFunctions(woodenDuck);
    callRefactoredDuckFunctions(rocketPoweredDuck);
}

function callRefactoredDuckFunctions(duck: DuckRefactored) {
    duck.display();
    duck.fly();
    duck.quack();
    duck.swim();
}

//initRefactoredDucks();

//#endregion

//#region design-pattern007
class DuckFinalForm {

    public constructor(private duckType: string,
        private quackBehaviour: QuackBehaviour,
        private flyBehaviour: FlyBehaviour
    ) {

    }

    public quack(): void {
        this.quackBehaviour.quack(this.duckType);
    }

    public swim(): void {
        console.log("%s swims.", this.duckType);
    }

    public display(): void {
        console.log("This is a %s", this.duckType);
    }

    public fly(): void {
        this.flyBehaviour.fly(this.duckType);
    }
}

function initFinalFormDucks() {
    const mallardDuck: DuckFinalForm = new DuckFinalForm("Mallard duck", new Quack(), new FlyWithWings());
    const redheadDuck: DuckFinalForm = new DuckFinalForm("Redhead duck", new Quack(), new FlyWithWings());
    const rubberDuck: DuckFinalForm = new DuckFinalForm("Rubber duck", new Squeak(), new FlyNoWay());

    const woodenDuck: DuckFinalForm = new DuckFinalForm("Wooden duck", new MuteQuack(), new FlyNoWay());
    const rocketPoweredDuck: DuckFinalForm = new DuckFinalForm("Rocket Powered Mallard duck", new Quack(), new RocketedPoweredFly());

    console.log("initFinalFormDucks");

    callFinalFormDuckFunctions(mallardDuck);
    callFinalFormDuckFunctions(redheadDuck);
    callFinalFormDuckFunctions(rubberDuck);
    callFinalFormDuckFunctions(woodenDuck);
    callFinalFormDuckFunctions(rocketPoweredDuck);
}

function callFinalFormDuckFunctions(duck: DuckFinalForm) {
    duck.display();
    duck.fly();
    duck.quack();
    duck.swim();
}

// initFinalFormDucks();

//#endregion

//#region design-pattern008

class FlyBehaviourSingleton {
    private static object: FlyBehaviourSingleton;
    private static flyWithWings: FlyBehaviour;
    private static flyNoway: FlyBehaviour;
    private static rocketPowered: FlyBehaviour;

    private constructor() {

    }

    public static getInstance(): FlyBehaviourSingleton {
        if (FlyBehaviourSingleton.object === null || FlyBehaviourSingleton.object === undefined) {
            FlyBehaviourSingleton.object = new FlyBehaviourSingleton();
        }
        return FlyBehaviourSingleton.object;
    }

    public getFlyWithWings(): FlyBehaviour {
        if (FlyBehaviourSingleton.flyWithWings === null || FlyBehaviourSingleton.flyWithWings === undefined) {
            FlyBehaviourSingleton.flyWithWings = new FlyWithWings();
        }
        return FlyBehaviourSingleton.flyWithWings;
    }

    public getFlyNoway(): FlyBehaviour {
        if (FlyBehaviourSingleton.flyNoway === null || FlyBehaviourSingleton.flyNoway === undefined) {
            FlyBehaviourSingleton.flyNoway = new FlyNoWay();
        }
        return FlyBehaviourSingleton.flyNoway;
    }

    public getRocketPowered(): FlyBehaviour {
        if (FlyBehaviourSingleton.rocketPowered === null || FlyBehaviourSingleton.rocketPowered === undefined) {
            FlyBehaviourSingleton.rocketPowered = new RocketedPoweredFly();
        }
        return FlyBehaviourSingleton.rocketPowered;
    }
}

class QuackBehaviourSingleton {
    private static object: QuackBehaviourSingleton;
    private static quack: QuackBehaviour;
    private static squeak: QuackBehaviour;
    private static muteQuack: QuackBehaviour;

    private constructor() {

    }

    public static getInstance(): QuackBehaviourSingleton {
        if (QuackBehaviourSingleton.object === null || QuackBehaviourSingleton.object === undefined) {
            QuackBehaviourSingleton.object = new QuackBehaviourSingleton();
        }
        return QuackBehaviourSingleton.object;
    }

    public getQuack(): QuackBehaviour {
        if (QuackBehaviourSingleton.quack === null || QuackBehaviourSingleton.quack === undefined) {
            QuackBehaviourSingleton.quack = new Quack();
        }
        return QuackBehaviourSingleton.quack;
    }

    public getSqeak(): QuackBehaviour {
        if (QuackBehaviourSingleton.squeak === null || QuackBehaviourSingleton.squeak === undefined) {
            QuackBehaviourSingleton.squeak = new Squeak();
        }
        return QuackBehaviourSingleton.squeak;
    }

    public getMuteQuack(): QuackBehaviour {
        if (QuackBehaviourSingleton.muteQuack === null || QuackBehaviourSingleton.muteQuack === undefined) {
            QuackBehaviourSingleton.muteQuack = new MuteQuack();
        }
        return QuackBehaviourSingleton.muteQuack;
    }
}

function initFinalFormDucksWithSingleton() {
    const quackSingleton: QuackBehaviourSingleton = QuackBehaviourSingleton.getInstance();
    const flySingleton: FlyBehaviourSingleton = FlyBehaviourSingleton.getInstance();

    const mallardDuck: DuckFinalForm = new DuckFinalForm("Mallard duck",
        quackSingleton.getQuack(),
        flySingleton.getFlyWithWings());

    const redheadDuck: DuckFinalForm = new DuckFinalForm("Redhead duck",
        quackSingleton.getQuack(),
        flySingleton.getFlyWithWings());

    const rubberDuck: DuckFinalForm = new DuckFinalForm("Rubber duck",
        quackSingleton.getSqeak(),
        flySingleton.getFlyNoway());

    const woodenDuck: DuckFinalForm = new DuckFinalForm("Wooden duck",
        quackSingleton.getMuteQuack(),
        flySingleton.getFlyNoway());

    const rocketPoweredDuck: DuckFinalForm = new DuckFinalForm("Rocket Powered Mallard duck",
        quackSingleton.getQuack(),
        flySingleton.getRocketPowered());

    console.log("initFinalFormDucksWithSingleton");

    callFinalFormDuckFunctions(mallardDuck);
    callFinalFormDuckFunctions(redheadDuck);
    callFinalFormDuckFunctions(rubberDuck);
    callFinalFormDuckFunctions(woodenDuck);
    callFinalFormDuckFunctions(rocketPoweredDuck);
}

// initFinalFormDucksWithSingleton();

//#endregion

//#region design-pattern009

class DuckFactory {
    private static instance: DuckFactory;
    private static flyBehaviour: FlyBehaviour;
    private static quackBehaviour: QuackBehaviour;

    private constructor() {

    }

    public static getInstance(): DuckFactory {
        if (DuckFactory.instance === null || DuckFactory.instance === undefined) {
            DuckFactory.instance = new DuckFactory();
        }
        return DuckFactory.instance;
    }

    public setQuack(): void {
        DuckFactory.quackBehaviour = QuackBehaviourSingleton.getInstance().getQuack();
    }

    public setSqueak(): void {
        DuckFactory.quackBehaviour = QuackBehaviourSingleton.getInstance().getSqeak();
    }

    public setMuteQuack(): void {
        DuckFactory.quackBehaviour = QuackBehaviourSingleton.getInstance().getMuteQuack();
    }

    public setFlyWithWings(): void {
        DuckFactory.flyBehaviour = FlyBehaviourSingleton.getInstance().getFlyWithWings();
    }
    public setFlyNoway(): void {
        DuckFactory.flyBehaviour = FlyBehaviourSingleton.getInstance().getFlyNoway();
    }

    public setFlyRocketPowered(): void {
        DuckFactory.flyBehaviour = FlyBehaviourSingleton.getInstance().getRocketPowered();
    }

    public getDuck(typeDuck: string): DuckFinalForm {
        return new DuckFinalForm(typeDuck, DuckFactory.quackBehaviour, DuckFactory.flyBehaviour);
    }

    public getMallardDuck(): DuckFinalForm {
        this.setFlyWithWings();
        this.setQuack();

        return this.getDuck("Mallard duck");
    }

    public getRedheadDuck(): DuckFinalForm {
        this.setFlyWithWings();
        this.setQuack();

        return this.getDuck("Redhead duck");
    }
}

function initFinalFormDucksWithFactory() {
    const duckFactory: DuckFactory = DuckFactory.getInstance();

    const mallardDuck: DuckFinalForm = duckFactory.getMallardDuck();// getDuck("Mallard duck", duckFactory);
    const redheadDuck: DuckFinalForm = getDuck("Redhead duck", duckFactory);

    duckFactory.setFlyNoway();
    duckFactory.setSqueak();

    const rubberDuck: DuckFinalForm = duckFactory.getDuck("Rubber duck");

    duckFactory.setMuteQuack();

    const woodenDuck: DuckFinalForm = duckFactory.getDuck("Wooden duck");

    duckFactory.setFlyRocketPowered();
    duckFactory.setQuack();

    const rocketPoweredDuck: DuckFinalForm = duckFactory.getDuck("Rocket Powered Mallard duck");

    callFinalFormDuckFunctions(mallardDuck);
    callFinalFormDuckFunctions(redheadDuck);
    callFinalFormDuckFunctions(rubberDuck);
    callFinalFormDuckFunctions(woodenDuck);
    callFinalFormDuckFunctions(rocketPoweredDuck);
}

function getDuck(typeDuck: string, duckFactory: DuckFactory): DuckFinalForm {

    duckFactory.setFlyWithWings();
    duckFactory.setQuack();

    const duck: DuckFinalForm = duckFactory.getDuck(typeDuck);

    return duck;
}

initFinalFormDucksWithFactory();

//#endregion