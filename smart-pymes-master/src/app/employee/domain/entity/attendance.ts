import {Employee} from "./employee";
import {ExcludeMethods} from "../../../../libs/types";

export enum AttendanceStatus {
    PRESENT = 'present',
    ABSENT = 'absent',
    LATE = 'late',
    JUSTIFIED = 'justified',
}

export class Attendance {
    id? : number;
    employee: Employee;
    check_in_at: Date;
    check_out_at: Date | null;
    status : AttendanceStatus;
    notes: string | null;

    private constructor(params : ExcludeMethods<Attendance>) {
        this.id = params.id;
        this.employee = params.employee;
        this.check_in_at = params.check_in_at;
        this.check_out_at = params.check_out_at ?? null;
        this.status = params.status;
        this.notes = params.notes ?? null;
    }

    static present(employee: Employee): Attendance {
        return new Attendance({
            employee: employee,
            check_in_at: new Date(),
            check_out_at: null,
            status : AttendanceStatus.PRESENT,
            notes : null,
        })
    }

    static fromDB(attendance: ExcludeMethods<Attendance>){
        return new Attendance({
            id: attendance.id,
            employee: attendance.employee,
            check_in_at: attendance.check_in_at,
            check_out_at: attendance.check_out_at,
            status : attendance.status,
            notes : attendance.notes,
        })
    }

    toDB(){
        return {
            id: this.id,
            employee_dni: this.employee.getDNI(),
            check_in_at: this.check_in_at,
            check_out_at: this.check_out_at,
            status: this.status,
            notes: this.notes,
        }
    }

}

