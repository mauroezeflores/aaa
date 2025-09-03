import {PostgresEmployeeRepository} from "./app/employee/infrastructure/repository/postgres.employee.repository";
import 'dotenv/config'
import {PostgresClient} from "./app/employee/infrastructure/client/postgres-knex";
import {PostgresAttendanceRepository} from "./app/employee/infrastructure/repository/postgres-attendance.repository";

console.log("CARGADO")
const postgres_client = new PostgresClient();
export const postgres_employee_repository = new PostgresEmployeeRepository(postgres_client);
export const postgres_attendance_repository = new PostgresAttendanceRepository(postgres_client);