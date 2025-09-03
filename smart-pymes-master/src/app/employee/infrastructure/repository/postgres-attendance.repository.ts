import {AttendanceRepository, FindAllAttendanceQuery} from "../../domain/port/attendance.repository";
import {Attendance} from "../../domain/entity/attendance";
import {PostgresClient} from "../client/postgres-knex";
import {Employee} from "../../domain/entity/employee";

export class PostgresAttendanceRepository implements AttendanceRepository {
    client: PostgresClient;

    constructor(client: PostgresClient) {
        this.client = client;
    }

    async save(attendance: Attendance): Promise<void> {
        return this.client.attendance.insert(attendance.toDB())
    }

    async markCheckOut(employee_dni: string): Promise<void> {
        return this.client.transaction(async trx =>{
            const last = await trx('attendance')
                .where({employee_dni})
                .orderBy('check_in_at', 'desc')
                .first('id');

            if(last){
                await trx('attendance')
                    .where({id: last.id})
                    .update({check_out_at: trx.fn.now()})
            }
        })
    }

    async findAll(query: FindAllAttendanceQuery): Promise<Attendance[]>{
        const query_builder = this.client.attendance.select(
            'attendance.*',
            'employee.dni as employee_dni',
            'employee.first_name as employee_first_name',
            'employee.last_name as employee_last_name',
            'employee.photo_url as employee_photo_url'
        )
            .join('employee', 'employee.dni', '=', 'attendance.employee_dni')
        if(query.date){
            query_builder.whereRaw('DATE(check_in_at) = ?', [query.date])
        }
        query_builder.orderBy('attendance.check_in_at', 'asc');
        const rows = await query_builder

        return rows.map(row => Attendance.fromDB({
            id: row.id,
            check_in_at: row.check_in_at,
            check_out_at: row.check_out_at,
            status : row.status,
            notes: row.notes,
            employee: new Employee({
                dni: row.employee_dni,
                first_name: row.employee_first_name,
                last_name: row.employee_last_name,
                photo_url: row.employee_photo_url,
                embedding: []
            })
        }))
    }
}