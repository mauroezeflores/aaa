import {File} from "../domain/entity/file";
import {FaceRecognitionService} from "../domain/port/face-recognition.service";
import {ImageService} from "../domain/port/image.service";
import {EmployeeRepository} from "../domain/port/employee.repository";
import {Employee} from "../domain/entity/employee";

type EnrollEmployeeParams = {
    dni: string;
    first_name: string;
    last_name: string;
    photo: File;
}

export class EnrollEmployeeUseCase {
    constructor(
        private readonly face_recognition_service: FaceRecognitionService,
        private readonly image_service: ImageService,
        private readonly employee_repository: EmployeeRepository,
    ) {

    }

    async execute(params: EnrollEmployeeParams) {
        this.validate(params);
        const recognition_result = await this.face_recognition_service.embeddingFromBuffer(params.photo);
        if(!recognition_result) {
            throw new Error('No recognition result');
        }
        const filename = await this.image_service.saveFromBuffer(params.photo, params.dni);
        const employee = new Employee({
            dni: params.dni,
            first_name: params.first_name,
            last_name: params.last_name,
            photo_url: this.image_service.getFilePath(filename),
            embedding: recognition_result.getEmbedding(),
        });
        await this.employee_repository.save(employee);
    }

    private validate(params: EnrollEmployeeParams) {
        const {dni, first_name, photo} = params;
        if (!dni || !first_name || !photo) {
            throw new Error('falta información');
        }
    }
}