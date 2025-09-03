import {Employee} from "../domain/entity/employee";
import {AttendanceRepository} from "../domain/port/attendance.repository";

export class CheckOutAttendanceUseCase {
    constructor(private attendance_repository: AttendanceRepository) {
    }

    async execute(employee: Employee): Promise<void> {
        await this.attendance_repository.markCheckOut(employee.getDNI());
    }
}