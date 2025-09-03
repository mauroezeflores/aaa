import {ExcludeMethods} from "../../../../libs/types";

export class Employee {
    dni: string;
    first_name: string;
    last_name: string;
    photo_url: string;
    embedding: number[];

    constructor(params: ExcludeMethods<Employee>) {
        this.dni = params.dni;
        this.first_name = params.first_name;
        this.last_name = params.last_name ?? '';
        this.photo_url = params.photo_url;
        this.embedding = params.embedding ?? [];
    }

    getEmbedding(): number[] {
        return this.embedding;
    }

    getDNI() {
        return this.dni;
    }
}