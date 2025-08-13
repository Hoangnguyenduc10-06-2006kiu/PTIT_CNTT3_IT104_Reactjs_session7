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

//   login(password: string): void {}

//   logout(): void {
//     if (this.isLogin) {
//       console.log("da dang xuat");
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

//   override login(password: string): void {
//     if (this.status === "active") {
//       if (this.isLogin === true) {
//         console.log("dang nhap thanh cong");
//       }
//     } else {
//       console.log("tai khon bi ban");
//     }
//   }
// }
// class adminAcc extends Account {
//   constructor(id: number, userName: string, password: string) {
//     super(id, userName, password, "admin");
//   }

//   banUser(user: userAcc): void {
//     user.status = "banned";
//     console.log(`khoa tai khaon  nay`);
//   }
// }

// const user = new userAcc(1, "linh", "123456", "user", "active");
// const admin = new adminAcc(1, "admin", "admin123");

// user.login("123456");
// admin.banUser(user);
// user.login("123456");
