import {Attendance} from "../entity/attendance";
export type FindAllAttendanceQuery = {
    date?: string;
}

export abstract class AttendanceRepository {
    abstract save(attendance: Attendance): Promise<void>;

    abstract markCheckOut(employee_dni: string): Promise<void>;

    abstract findAll(query: FindAllAttendanceQuery): Promise<Attendance[]>;
}