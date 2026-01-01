export class Admin {

    id!:number 
    name!:string
    email!:string
    password!:string
    token!:string
    constructor(id:number, name:string ,email:string,password:string,token:string){
        this.id = id ;
        this.name = name ;
        this.email = email ;
        this.password = password ;
        this.token = token ;
    }
}
