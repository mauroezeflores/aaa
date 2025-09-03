import {File} from "../domain/entity/file";
import {FaceRecognitionService} from "../domain/port/face-recognition.service";
import {EmployeeRepository} from "../domain/port/employee.repository";
import {Employee} from "../domain/entity/employee";

export class RecognizeEmployeesUseCase {
    constructor(
        private face_recognition_service: FaceRecognitionService,
        private employee_repository: EmployeeRepository,
    ) {
    }

    async execute(file: File): Promise<Employee | null> {
        if(!file){
            throw new Error("Foto no recibida");
        }
        const result = await this.face_recognition_service.embeddingFromBuffer(file);
        if(!result){
            return null;
        }
        return await this.employee_repository.findByEmbedding(result.getEmbedding());
    }
}