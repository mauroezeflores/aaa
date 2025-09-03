import multer from "multer";

export const uploadMem = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 4 * 1024 * 1024 }, // 4MB (ajustá)
    fileFilter: (_req, file, cb) => {
        if (!/^image\/(jpe?g|png)$/i.test(file.mimetype)) return cb(new Error('Solo JPG/PNG'));
        cb(null, true);
    },
});