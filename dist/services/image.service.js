"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateImage = exports.deleteImage = exports.createImage = void 0;
const crypto_1 = require("crypto");
const path_1 = __importDefault(require("path"));
const sharp_1 = __importDefault(require("sharp"));
const promises_1 = __importDefault(require("fs/promises"));
const logger_config_1 = __importDefault(require("../configs/logger.config"));
const createImage = (file) => __awaiter(void 0, void 0, void 0, function* () {
    const fileName = `${(0, crypto_1.randomUUID)()}.jpg`;
    const filePath = path_1.default.join(process.cwd(), "public/images", fileName);
    try {
        yield (0, sharp_1.default)(file).resize(800).jpeg({ quality: 70 }).toFile(filePath);
    }
    catch (err) {
        logger_config_1.default.error(`createImage service error: ${err.message}`);
        throw err;
    }
    return `${process.env.BASE_URL}/images/${fileName}`;
});
exports.createImage = createImage;
const deleteImage = (imageUrl) => __awaiter(void 0, void 0, void 0, function* () {
    const url = new URL(imageUrl);
    const fileName = path_1.default.basename(url.pathname);
    const filePath = path_1.default.join(process.cwd(), "public", "images", fileName);
    try {
        yield promises_1.default.unlink(filePath);
    }
    catch (err) {
        logger_config_1.default.error(`deleteImage service error: ${err.message}`);
        throw err;
    }
});
exports.deleteImage = deleteImage;
const updateImage = (oldImageUrl, file) => __awaiter(void 0, void 0, void 0, function* () {
    const newImage = (0, exports.createImage)(file);
    (0, exports.deleteImage)(oldImageUrl);
    return newImage;
});
exports.updateImage = updateImage;
