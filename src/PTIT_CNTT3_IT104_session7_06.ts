// class Account {
//   public id: number;
//   public userName: string;
//   private password: string;
//   public isLogin: boolean;
//   public role: string;

//   constructor(id: number, userName: string, password: string, role: string) {
//     this.id = id;
//     this.userName = userName;
//     this.password = password;
//     this.isLogin = false;
//     this.role = role;
//   }

//   login(): void {}

//   logout(): void {
//     if (this.isLogin) {
//       console.log("dang xuat thanh cong");
//       this.isLogin = false;
//     }
//   }
// }

// class userAcc extends Account {
//   public status: string;

//   constructor(
//     id: number,
//     userName: string,
//     password: string,
//     role: string,
//     status: string
//   ) {
//     super(id, userName, password, role);
//     this.status = status;
//   }

//   override login(): void {
//     if (this.status === "active") {
//       this.isLogin = true;
//       console.log("dang nhap thanh cong");
//     } else {
//       console.log("dang nhap khong thanh cong");
//     }
//   }
// }

// class adminAcc extends Account {
//   constructor(id: number, userName: string, password: string) {
//     super(id, userName, password, "admin");
//   }

//   banUser(user: userAcc): void {
//     user.status = "banned";
//     console.log(`tai khoan nay bi khoa`);
//   }
// }

// const user = new userAcc(1, "linh", "123456", "user", "active");
// const admin = new adminAcc(1, "admin", "admin123");

// user.login();
// admin.banUser(user);
