/*class Employee có thuộc tính:
name: Tên nhân viên, có phạm vi truy cập là public.
company: Tên công ty, có phạm vi truy cập là protected.
phone: Số điện thoại, có phạm vi truy cập là private.
Phương thức:
printInfo(): In ra tất cả các thuộc tính của lớp Employee (bao gồm name, company, phone).
class Manager:
Lớp con kế thừa từ Employee.
Thêm thuộc tính mới teamSize: Số lượng thành viên.
Phương thức:
printInfo(): Ghi đè phương thức printInfo() từ lớp Employee để in thêm thông tin về teamSize cùng với các thông tin từ lớp cha.*/
class Employee {
  public name: string;
  protected company: string;
  private phone: string;

  constructor(name: string, company: string, phone: string) {
    this.name = name;
    this.company = company;
    this.phone = phone;
  }
  getPhone(): string {
    return this.phone;
  }

  setPhone(newPhone): any {
    this.phone = newPhone;
  }
  printfInfo(): string {
    return `name: ${this.name}
           company:${this.company}
           phone: ${this.phone} `;
  }
}

class Manager extends Employee {
  teamSize: number;
  constructor(name: string, company: string, phone: string, teamSize: number) {
    super(name, company, phone);
    this.teamSize = teamSize;
  }
  printfInfo(): string {
    return `name: ${this.name}
company:${this.company}
team Size: ${this.teamSize} 
phone: ${this.getPhone()}`;
  }
}
let staff = new Manager("duc", "samsung", "012345", 5);
console.log(staff.printfInfo());
