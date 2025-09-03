import {RecognitionResult} from "../entity/recognition-result";
import {File} from "../entity/file";

export abstract class FaceRecognitionService {
    abstract embeddingFromBuffer(file: File): Promise<RecognitionResult | null>;
}