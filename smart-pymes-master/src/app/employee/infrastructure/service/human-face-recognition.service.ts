import {FaceRecognitionService} from "../../domain/port/face-recognition.service";
import path from 'node:path'
import {pathToFileURL} from 'node:url';
import Human from "@vladmandic/human";
import {File} from "../../domain/entity/file";
import {RecognitionResult} from "../../domain/entity/recognition-result";

export class HumanFaceRecognitionService extends FaceRecognitionService {
    human: Human
    models_dir: string
    models_url: string
    loaded = false

    constructor() {
        super();
        this.models_dir = path.resolve('models');
        this.models_url = pathToFileURL(this.models_dir + path.sep).href;
        this.human = new Human({
            modelBasePath: this.models_url,
            backend: 'tensorflow',
            face: {
                enabled: true,
                detector: {enabled: true, rotation: false, modelPath: 'blazeface.json'},
                description: {enabled: true, modelPath: 'faceres.json'},
                mesh: {enabled: false}, iris: {enabled: false},
                emotion: {enabled: false},
            },
            body: {enabled: false}, hand: {enabled: false}, gesture: {enabled: false}, object: {enabled: false}
        });
        this.loaded = false;
        this.loadModels()
    }

    async embeddingFromBuffer(file: File): Promise<RecognitionResult | null> {
        if (!file.buffer) {
            throw new Error('empty-buffer');
        }
        const decoded_image = this.decode(file);
        try {
            const result = await this.human.detect(decoded_image);
            const face = result.face?.[0];
            if (!face || !face.embedding) {
                return null;
            }

            return new RecognitionResult({
                embedding: face.embedding as number[],
                detectorScore: face.boxScore
            })
        } finally {
            this.human.tf.dispose(decoded_image);
        }
    }

    private loadModels() {
        if (!this.loaded) {
            this.human.tf.ready()
            this.human.load()
                .then(() => {
                    this.loaded = true
                })
                .catch((err) => {
                    console.error(err)
                })
        }
    }

    private decode(file: File) {
        return this.human.tf.tidy(() => {
            const decoded = this.human.tf.node.decodeImage(file.buffer);
            const rgb = decoded.shape[2] === 4
                ? this.human.tf.slice(decoded, [0, 0, 0], [-1, -1, 3])
                : decoded;
            const batched = this.human.tf.expandDims(rgb, 0);
            return this.human.tf.cast(batched, 'float32');
        });
    }

}