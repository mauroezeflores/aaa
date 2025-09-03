import {Employee} from "../entity/employee";

export abstract class EmployeeRepository {
    abstract save(employee: Employee): Promise<void>;
    abstract findByEmbedding(embedding: number[]): Promise<Employee | null>;
}