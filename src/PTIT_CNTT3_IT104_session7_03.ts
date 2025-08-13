abstract class Animal {
  public name: string;
  constructor(name: string) {
    this.name = name;
  }
  abstract makeNoise(): string;
  printName(): string {
    return this.name;
  }
}

class Dog extends Animal {
  constructor(name: string) {
    super(name);
  }
  makeNoise(): string {
    return "meo meo";
  }
}

class Cat extends Animal {
  constructor(name: string) {
    super(name);
  }
  makeNoise(): string {
    return "gau gau";
  }
}

let myDog = new Dog(" cho canh")
console.log(myDog.printName());
console.log(myDog.makeNoise());

let myCat = new Dog(" meo canh");
console.log(myDog.printName());
console.log(myDog.makeNoise());