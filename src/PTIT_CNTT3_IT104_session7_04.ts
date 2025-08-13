abstract class Person {
  public name: string;

  constructor(name: string) {
    this.name = name;
  }

  displayInfo(): string {
    return this.name;
  }
}

class Student extends Person {
  public id: string;
  constructor(id: string, name: string) {
    super(name);
    this.id = id;
  }
  displayInfo(): string {
    return ` ten: ${this.name}
    ma sinh vien: ${this.id}`;
  }
}
class Teacher extends Person {
  public subject: string;

  constructor(name: string, subject: string) {
    super(name);
    this.subject = subject;
  }
  displayInfo(): string {
    return ` ten: ${this.name}
    mon hoc: ${this.subject}`;
  }
}
let myTeacher = new Teacher("Trinh Hai","reacjs")
console.log(myTeacher.displayInfo());
let myStudent = new Teacher("duc", "B24DTCN329");
console.log(myStudent.displayInfo());