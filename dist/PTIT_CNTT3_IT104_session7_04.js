class Person {
    constructor(name) {
        this.name = name;
    }
    displayInfo() {
        return this.name;
    }
}
class Student extends Person {
    constructor(id, name) {
        super(name);
        this.id = id;
    }
    displayInfo() {
        return ` ten: ${this.name}
    ma sinh vien: ${this.id}`;
    }
}
class Teacher extends Person {
    constructor(name, subject) {
        super(name);
        this.subject = subject;
    }
    displayInfo() {
        return ` ten: ${this.name}
    mon hoc: ${this.subject}`;
    }
}
let myTeacher = new Teacher("Trinh Hai", "reacjs");
console.log(myTeacher.displayInfo());
let myStudent = new Teacher("duc", "B24DTCN329");
console.log(myStudent.displayInfo());
