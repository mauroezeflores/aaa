import {EmployeeRepository} from "../../domain/port/employee.repository";
import {Employee} from "../../domain/entity/employee";
import {PostgresClient} from "../client/postgres-knex";

export class PostgresEmployeeRepository implements EmployeeRepository {
    client: PostgresClient;

    constructor(client: PostgresClient) {
        this.client = client
    }

    async findByEmbedding(embedding: number[]): Promise<Employee | null> {
        const vec = this.toVectorParam(embedding);
        const rows = await this.client.employee
            .select(
                'dni',
                'first_name',
                'last_name',
                'photo_url',
                'embedding',
                this.client.raw('embedding <=> ?::vector as distance', [vec])
            )
            .orderBy('distance', 'asc')
            .limit(1);
        if (!rows.length) {
            return null;
        }
        const row = rows[0];

        if(row.distance > 0.3){
            return null;
        }

        return new Employee({
            dni: row.dni,
            first_name: row.first_name,
            last_name: row.last_name,
            photo_url: row.photo_url,
            embedding: this.parseVector(row.embedding),
        })
    }

    async save(employee: Employee): Promise<void> {
        const vector = this.toVectorParam(employee.getEmbedding())
        await this.client.employee.insert({
            dni: employee.dni,
            first_name: employee.first_name,
            last_name: employee.last_name,
            photo_url: employee.photo_url,
            embedding: this.client.raw('?::vector', [vector])
        })
            .onConflict('dni')
            .merge({
                first_name: employee.first_name,
                last_name: employee.last_name,
                embedding: this.client.raw('?::vector', [this.toVectorParam(employee.getEmbedding())])
            });
    }

    private toVectorParam(embedding: number[]): string {
        const safe = embedding.map(v => Number.isFinite(v) ? Number(v) : 0);
        return '[' + safe.join(',') + ']';
    }

    private parseVector(s: string): number[] {
        return s
            .slice(1, -1) // quita los corchetes
            .split(',')
            .map(Number);
    }
}