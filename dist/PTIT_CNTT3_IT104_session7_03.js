class Animal {
    constructor(name) {
        this.name = name;
    }
    printName() {
        return this.name;
    }
}
class Dog extends Animal {
    constructor(name) {
        super(name);
    }
    makeNoise() {
        return "meo meo";
    }
}
class Cat extends Animal {
    constructor(name) {
        super(name);
    }
    makeNoise() {
        return "gau gau";
    }
}
let myDog = new Dog(" cho canh");
console.log(myDog.printName());
console.log(myDog.makeNoise());
let myCat = new Dog(" meo canh");
console.log(myDog.printName());
console.log(myDog.makeNoise());
