export class Dto {
    success: boolean;
    message: string;
    data?: any;

    private constructor(success: boolean, message: string, data: any) {
        this.success = success;
        this.message = message;
        this.data = data;
    }

    static success(message:string, data?:any) {
        return new Dto(true,message,data)
    }

    static error(message:string, data?:any) {
        return new Dto(false,message,data)
    }

}