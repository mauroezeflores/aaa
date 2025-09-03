import {ImageService} from "../../domain/port/image.service";
import {File} from "../../domain/entity/file";
import path from 'node:path';
import fs from "node:fs";

export class FileSystemImageService extends ImageService {
    upload_dir: string;

    constructor() {
        super();
        this.upload_dir = 'uploads';
        this.ensureUploadsDirs();
    }

    async saveFromBuffer(file: File, filename: string): Promise<string> {
        const new_filename = `${filename}${this.extFrom(file)}`;
        const save_path = path.resolve(this.upload_dir, new_filename);
        await fs.promises.writeFile(save_path, file.buffer);
        return new_filename;
    }

    getFilePath(filename: string): string {
        return path.join(this.upload_dir, filename);
    }

    private extFrom(file: File) {
        const by_name = (file.originalname && path.extname(file.originalname).toLowerCase()) || '';
        if (by_name) return by_name;
        if (file.mimetype === 'image/jpeg') return '.jpg';
        if (file.mimetype === 'image/png') return '.png';
        return '.jpg';
    }

    private ensureUploadsDirs() {
        if (!fs.existsSync(this.upload_dir)) {
            fs.mkdirSync(this.upload_dir, {recursive: true});
        }
    }
}