import fs from 'node:fs';
import path from 'node:path';

export function ensureUploadsDirs() {
    const dir = path.resolve('uploads');
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }
    return dir;
}
