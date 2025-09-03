import {Router} from 'express';
import {Dto} from "./dto";
import {FindEmployeesUseCase} from "../../application/find-employees.use-case";
import {postgres_attendance_repository} from "../../../../instances";
import {omit} from "../../../../libs/types";
export const attendanceRouter = Router();

attendanceRouter.route('/attendance')
    .get(async (req, res) => {
        try {
            console.log(req.query);
            const use_case = new FindEmployeesUseCase(postgres_attendance_repository);
            const attendances = await use_case.execute(req.query as any);
            res.status(200).json(Dto.success('Empleados encontrados', { attendances}));
        } catch (e: any) {
            return res.status(500).json(Dto.error(e.message || 'Error interno'));
        }
    })
