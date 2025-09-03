type FileParams = {
    mimetype: string
    originalname: string
    buffer: Buffer
}

export class File {
    mimetype: string
    originalname: string
    buffer: Buffer

    constructor(params: FileParams) {
        this.validateParams(params);
        this.mimetype = params.mimetype;
        this.originalname = params.originalname;
        this.buffer = params.buffer;
    }

    private validateParams(params: FileParams) {
        if(!params.mimetype || !params.originalname || !params.buffer) {
            throw new Error(`Error al crear el archivo: ${params.originalname}`);
        }
    }
}