class Vehicle {
    constructor(name, speed, id) {
        this.name = name;
        this.speed = speed;
        this.id = id;
    }
    slowDown() {
        if (this.speed === 0) {
            return "xe dang dung!!";
        }
        else {
            return this.speed--;
        }
    }
    speedUp() {
        return this.speed++;
    }
    showSpeed() {
        return this.speed;
    }
}
class Bicycle extends Vehicle {
    constructor(name, speed, id, gear) {
        super(name, speed, id);
        this.gear = gear;
    }
    getGear() {
        return this.gear;
    }
    showInfo() {
        return `id cau phuong tien:${this.id}
ten phuong tien: ${this.name}
toc do hien tai cua xe: ${this.speed}
so banh rang cua xe: ${this.gear}
`;
    }
}
let moto = new Bicycle("moto", 9, 1, 12);
console.log(moto.showInfo());
