import {AttendanceRepository} from "../domain/port/attendance.repository";

type FindEmployeesUseCaseQuery = {
    date: string
}
export class FindEmployeesUseCase {
    constructor(private attendance_repository: AttendanceRepository) {
    }

    async execute(query: FindEmployeesUseCaseQuery) {
        return this.attendance_repository.findAll(query);
    }
}