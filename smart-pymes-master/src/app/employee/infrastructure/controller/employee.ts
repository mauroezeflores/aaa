import {Router} from "express";
import {Dto} from "./dto";
import {postgres_attendance_repository, postgres_employee_repository} from "../../../../instances";
import {uploadMem} from "../client/multer";
import {EnrollEmployeeUseCase} from "../../application/enroll-employee.use-case";
import {HumanFaceRecognitionService} from "../service/human-face-recognition.service";
import {FileSystemImageService} from "../service/file-system-image.service";
import {File} from "../../domain/entity/file";
import {RecognizeEmployeesUseCase} from "../../application/recognize-employee.use-case";
import {CheckInAttendanceUseCase} from "../../application/check-in-attendance.use-case";
import {AttendanceStatus} from "../../domain/entity/attendance";
import {CheckOutAttendanceUseCase} from "../../application/check-out-attendance.use-case";

export const employeeRouter = Router();

enum RecognitionType {
    CHECK_IN = 'check_in',
    CHECK_OUT = 'check_out',
}

employeeRouter.route('/employee')
    .post(uploadMem.single('photo'), async (req, res) => {
        try {
            const {body, file} = req;
            if(!file || file.buffer.length === 0){
                return res.status(400).json(Dto.error('Foto no encontrada'));
            }
            const use_case = new EnrollEmployeeUseCase(
                new HumanFaceRecognitionService(),
                new FileSystemImageService(),
                postgres_employee_repository
            )
            await use_case.execute({
                dni: body.dni,
                first_name: body.first_name,
                last_name: body.last_name,
                photo: new File(file)
            });

            return res.json(Dto.success('Se registró correctamente'));
        } catch (e: any) {
            return res.status(500).json(Dto.error(e.message || 'Error interno'));
        }
    })
    .put(uploadMem.single('photo'), async (req, res) => {
        try {
            if (!req.file) {
                return res.status(400).json(Dto.error('Foto no recibida'))
            }
            const use_case = new RecognizeEmployeesUseCase(
                new HumanFaceRecognitionService(),
                postgres_employee_repository
            );
            const employee = await use_case.execute(new File(req.file));
            if (!employee) {
                return res.status(400).json(Dto.success('No se encontraron coincidencia', {recognize: false}));
            }

            switch (req.body.recognition_type) {
                case RecognitionType.CHECK_IN:
                    const check_in_use_case = new CheckInAttendanceUseCase(postgres_attendance_repository);
                    await check_in_use_case.execute(employee, AttendanceStatus.PRESENT);
                    break;
                case RecognitionType.CHECK_OUT:
                    const check_out_use_case = new CheckOutAttendanceUseCase(postgres_attendance_repository);
                    await check_out_use_case.execute(employee);
                    break;
                default:
                    return res.status(400).json(Dto.error('Falta parametro `recognition_type`: check_in | check_out'));
            }

            return res.json(Dto.success('Asistencia registrada correctamente', {
                recognize: true,
                first_name: employee.first_name,
                last_name: employee.last_name
            }));
        } catch (e: any) {
            return res.status(400).json(Dto.error(e.message || 'Error interno'));
        }
    })

