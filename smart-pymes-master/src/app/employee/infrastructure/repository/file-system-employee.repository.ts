import {promises as fs} from 'node:fs';
import path from 'node:path';
import {EmployeeRepository} from "../../domain/port/employee.repository";
import {Employee} from "../../domain/entity/employee";


const DATA_FILE = path.resolve('data', 'embeddings.json');
export class FileSystemEmployeeRepository extends EmployeeRepository {
    cache: Map<string, Employee> = new Map();
    ready: Promise<void>;

    constructor() {
        super();
        this.ready = this.load();
    }

    async findById(dni: string): Promise<Employee> {
        await this.ready;
        const hit = this.cache.get(dni);
        if (!hit) throw new Error(`Employee not found: ${dni}`);
        return  hit;
    }

    async save(employee: Employee): Promise<void> {
        await this.ready;
        this.cache.set(employee.dni, employee);
        await this.flush();
    }

    async findByEmbedding(embedding: number[]): Promise<Employee | null> {
        await this.ready;
        return this.findBestMatch(embedding, Array.from(this.cache.values()))
    }

    private async load(): Promise<void> {
        try {
            const txt = await fs.readFile(DATA_FILE, 'utf-8');
            const arr = JSON.parse(txt) as any[];

            this.cache = new Map(
                arr.map((raw) => {
                    const item = new Employee(raw);
                    return [item.dni, item] as const;
                }),
            );
        } catch (e: any) {
            if (e.code === 'ENOENT') {
                await this.flush();
            } else {
                throw e;
            }
        }
    }

    private async flush(): Promise<void> {
        const arr = Array.from(this.cache.values());
        const tmp = DATA_FILE + '.tmp';
        await fs.mkdir(path.dirname(DATA_FILE), {recursive: true});
        await fs.writeFile(tmp, JSON.stringify(arr, null, 2));
        await fs.rename(tmp, DATA_FILE);
    }

    private findBestMatch(embedding: number[], employees: Employee[], threshold = 0.35 ): Employee | null {
        let best_match:  EmployeeBestMatch | null = null;
        for (const employee of employees) {
            const d =  this.cosineDistance(embedding, employee.getEmbedding())
            if(!best_match){
               best_match = new EmployeeBestMatch(employee, d);
               continue;
            }
            if(best_match && best_match.distance){
                best_match = new EmployeeBestMatch(employee, d);
            }
        }
        return best_match && best_match.isMatch(threshold) ? best_match.getEmployee() : null;
    }

    private cosineDistance(a: number[], b: number[]) {
        let dot = 0, na = 0, nb = 0;
        for (let i = 0; i < a.length; i++) { dot += a[i]*b[i]; na += a[i]*a[i]; nb += b[i]*b[i]; }
        return 1 - (dot / (Math.sqrt(na) * Math.sqrt(nb) + 1e-8)); // menor = más parecido
    }
}


class EmployeeBestMatch {
    employee: Employee;
    distance: number;
    constructor(employee: Employee,distance:number ) {
        this.employee = employee;
        this.distance = distance;
    }

    isMatch(threshold: number): boolean {
        return Number.isFinite(this.distance) && this.distance <= threshold
    }

    getEmployee() {
        return this.employee;
    }

}