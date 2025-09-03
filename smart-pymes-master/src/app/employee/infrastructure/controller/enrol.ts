import {Router} from "express";
import {uploadMem} from "../client/multer";
import {EnrollEmployeeUseCase} from "../../application/enroll-employee.use-case";
import {HumanFaceRecognitionService} from "../service/human-face-recognition.service";
import {FileSystemImageService} from "../service/file-system-image.service";
import {Dto} from "./dto";
import {File} from '../../domain/entity/file'
import {postgres_employee_repository} from '../../../../instances'
export const enrolRouter = Router();

enrolRouter.post('/enroll', uploadMem.single('photo'), async (req, res) => {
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
});
