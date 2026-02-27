import multer from "multer";

const storage = multer.memoryStorage(); // We'll hold the file in memory and stream to Cloudinary

const upload = multer({
    storage,
    limits: {
        fileSize: 10 * 1024 * 1024, // 10 MB limit
    },
});

export default upload;
