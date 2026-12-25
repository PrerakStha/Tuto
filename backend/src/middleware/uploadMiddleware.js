import multer from 'multer';
import crypto from 'crypto';
import { AVATAR_DIR } from "../utils/fileHelpers.js";

const allowedTypes = {
    "image/jpeg": ".jpg",
    "image/png": ".png",
    "image/webp": ".webp",
};

const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, AVATAR_DIR),
    filename: (req, file, cb) => {
        const unique = `${Date.now()}-${crypto.randomBytes(6).toString("hex")}`; 
        cb(null, unique + allowedTypes[file.mimetype]); 
    },
});

const upload = multer({
    storage,
    limits: { fileSize: 2 * 1024 * 1024, files:1}, //Its 2mb 
    fileFilter: (req, file, cb) => {
        if(allowedTypes[file.mimetype]) return cb(null, true); 
        cb(new Error("Only jpg, png and webp images are allowed")); 
    }
});

export function uploadAvatar(req,res,next){
    upload.single("avatar")(req,res,(err)=>{
        if(!err) return next(); 
        const message = 
        err.code == "LIMIT_FILE_SIZE" ? "File too large (max 2MB)" : err.message;
        res.status(400).json({message});
    });
} 
