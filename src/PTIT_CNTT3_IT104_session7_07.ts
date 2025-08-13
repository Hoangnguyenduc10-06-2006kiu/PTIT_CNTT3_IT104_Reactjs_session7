// class Account {
//   public accountNumber: string;
//   protected balance: number;
//   protected history: string[];
//   protected status: string;

//   constructor(accountNumber: string, balance: number = 0) {
//     this.accountNumber = accountNumber;
//     this.balance = balance;
//     this.history = [];
//     this.status = "active";
//   }
//   deposit(money: number) {
//     this.balance = this.balance + money;
//     this.history.push(`nap vao ${money}}`);
//   }

//   withdraw(money: number) {
//     if (money < this.balance) {
//       this.balance = this.balance - money;
//       this.history.push(`rut ${money}`);
//     }
//   }

//   showHistory() {
//     console.log("lich su giao dich");
//     for (let i = 0; i < this.history.length; i++) {
//       console.log(this.history[i]);
//     }
//   }
// }

// class SavingAccount extends Account {
//   public interestRate: number;

//   constructor(accountNumber: string, balance: number, interestRate: number) {
//     super(accountNumber, balance);
//     this.interestRate = interestRate;
//   }
//   withdraw(money: number) {
//     if (money > this.balance) {
//       money = this.balance;
//     }
//     this.balance = this.balance - money;
//     this.history.push(`rut ${money}`);
//   }
// }

// let acc = new SavingAccount("12345", 1000, 0.05);

// acc.deposit(500);
// acc.withdraw(300);
// acc.withdraw(2000);
// acc.showHistory();
