class Vehicle {
  protected name: string;
  protected speed: number;
  protected id: number;

  constructor(name: string, speed: number, id: number) {
    this.name = name;
    this.speed = speed;
    this.id = id;
  }
  slowDown(): number |string {
    if(this.speed === 0){
        return "xe dang dung!!";
        
    }else{
        return this.speed--;
    }
  }

  speedUp(): number {
    return this.speed++;
  }
  
  showSpeed():number{
    return  this.speed
  }
}

class Bicycle extends Vehicle {
  private gear: number;
  constructor(name: string, speed: number, id: number, gear: number) {
    super(name, speed, id);
    this.gear = gear;
  }
  getGear(){
    return this.gear
  }
  showInfo():string{
return `id cau phuong tien:${this.id}
ten phuong tien: ${this.name}
toc do hien tai cua xe: ${this.speed}
so banh rang cua xe: ${this.gear}
`;
  }
}
let moto = new Bicycle("moto",9,1,12)
console.log(moto.showInfo());

