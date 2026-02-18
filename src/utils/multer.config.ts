import { diskStorage } from 'multer';
import { BadRequestException } from '@nestjs/common';
import { extname } from 'path';
import * as fs from 'fs';

export const multerConfigFactory = (
    folder: string,
    options: {
        maxSize: number;
        allowedMimeTypes: string[];
    },
) => ({
    storage: diskStorage({
        destination: (req, file, cb) => {
            const uploadPath = `./uploads/${folder}`;
            if (!fs.existsSync(uploadPath)) {
                fs.mkdirSync(uploadPath, { recursive: true });
            }
            cb(null, uploadPath);
        },
        filename: (req, file, cb) => {
            const uniqueName =
                Date.now() + '-' + Math.round(Math.random() * 1e9);
            cb(null, uniqueName + extname(file.originalname));
        },
    }),
    limits: {
        fileSize: options.maxSize,
    },
    fileFilter: (req, file, cb) => {
        if (!options.allowedMimeTypes.includes(file.mimetype)) {
            return cb(
                new BadRequestException('Invalid file type'),
                false,
            );
        }
        cb(null, true);
    },
});