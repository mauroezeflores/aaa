import {File} from "../entity/file";

export abstract class ImageService {
    abstract saveFromBuffer(file: File, filename: string): Promise<string>;

    abstract getFilePath(filename: string): string;
}