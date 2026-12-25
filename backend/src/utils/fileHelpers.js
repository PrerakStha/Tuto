import fs from 'fs';
import path from "path";

export const UPLOAD_ROOT = path.join(process.cwd(), "uploads");
export const AVATAR_DIR = path.join(UPLOAD_ROOT, "avatars");

fs.mkdirSync(AVATAR_DIR, { recursive: true });

export function avatarPublicPath(filename){
    return `/uploads/avatars/${filename}`;
}

export function deleteLocalFile(absolutePath) {
    if(absolutePath) fs.unlink(absolutePath, () => {}); 
}

export function deleteStoredFile(publicPath) {
    if(!publicPath) return;
    const absolute = path.join(process.cwd(), publicPath);
    if(!absolute.startsWith(UPLOAD_ROOT + path.sep)) return;
    fs.unlink(absolute, () => {});
}

