import {Employee} from "../domain/entity/employee";
import {AttendanceRepository} from "../domain/port/attendance.repository";
import {Attendance, AttendanceStatus} from "../domain/entity/attendance";

export class CheckInAttendanceUseCase {
    constructor(
        private attendance_repository: AttendanceRepository,
    ) {}

    async execute(employee: Employee, attendance_status: AttendanceStatus ): Promise<void> {
        let attendance: Attendance | null = null;
        switch (attendance_status) {
            case AttendanceStatus.PRESENT:
                attendance = Attendance.present(employee);
                break;
            default:
                throw new Error("Attendance type not found");
        }
       await this.attendance_repository.save(attendance);
    }
}