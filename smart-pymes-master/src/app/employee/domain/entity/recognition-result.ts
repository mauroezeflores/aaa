import {ExcludeMethods} from "../../../../libs/types";

export class RecognitionResult {
    embedding: number[];
    detectorScore: number;

    constructor(params: ExcludeMethods<RecognitionResult>) {
        this.embedding = params.embedding;
        this.detectorScore = params.detectorScore;
        this.isConfident()
    }

    getEmbedding() {
        return this.embedding;
    }

    private isConfident() {
        if(this.detectorScore < 0.79){
            throw new Error("No se pudo detectar el rostro");
        }
    }

}
