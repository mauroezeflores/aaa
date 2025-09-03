type LoginParams = {
    username: string,
    password: string,
}
export class LoginUseCase {
    username: string;
    password: string;
    constructor() {
        this.username = "admin-labo";
        this.password = "ungs-labo";
    }

    async execute(params: LoginParams): Promise<void> {
        const { username, password } = params;
        if(!username || !password) {
            throw new Error("Usuario o contraseña incorrecto");
        }
        if(username !== this.username || password !== this.password) {
            throw new Error("Usuario o contraseña incorrecto");
        }
    }
}