export class Login {
    id!: number;
    name!: string;
    email!: string;
    password!: string;
    phoneNumber!: string;
    token!: string ;
    constructor(id: number,name: string,email: string,password: string,phoneNumber: string ,token: string) {
      this.id = id;
      this.name = name;
      this.email = email;
      this.password = password;
      this.phoneNumber = phoneNumber;
      this.token = token ;
    }
  }
  