class Account {
    constructor(accountNumber, balance = 0) {
        this.accountNumber = accountNumber;
        this.balance = balance;
        this.history = [];
        this.status = "active";
    }
    deposit(money) {
        this.balance = this.balance + money;
        this.history.push(`nap ${money}`);
    }
    withdraw(money) {
        if (money < this.balance) {
            this.balance = this.balance - money;
            this.history.push(`rut ${money}`);
        }
    }
    showHistory() {
        console.log("lich su:");
        for (let i = 0; i < this.history.length; i++) {
            console.log(this.history[i]);
        }
    }
}
class CheckingAccount extends Account {
    constructor(accountNumber, balance, overdraftLimit) {
        super(accountNumber, balance);
        this.overdraftLimit = overdraftLimit;
    }
    withdraw(money) {
        if (money < this.balance + this.overdraftLimit) {
            // Số tiền tối đa có thể rút = số dư + hạn mức thấu chi
            this.balance -= money;
            this.history.push(`rut ${money}`);
        }
    }
}
let acc = new CheckingAccount("541156", 1000, 539);
acc.deposit(300000);
acc.withdraw(100);
acc.withdraw(8265);
acc.showHistory();
