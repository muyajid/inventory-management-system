"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.resetPasswordSchema = exports.loginSchema = void 0;
const joi_1 = __importDefault(require("joi"));
exports.loginSchema = joi_1.default.object({
    username: joi_1.default.string().min(3).max(20).required().messages({
        "string.min": "Username minimal 3 karakter",
        "string.max": "Username maksimal 20 karakter",
        "string.empty": "Username tidak boleh kosong",
        "any.required": "Username wajib diisi",
    }),
    password: joi_1.default.string().required().messages({
        "string.empty": "Password tidak boleh kosong",
        "any.required": "Password wajib diisi"
    })
});
exports.resetPasswordSchema = joi_1.default.object({
    passwordLama: joi_1.default.string().required().messages({
        "string.empty": "Password lama tidak boleh kosong",
        "any.required": "Password lama wajib diisi"
    }),
    passwordBaru: joi_1.default.string().required().messages({
        "string.empty": "Password baru tidak boleh kosong",
        "any.required": "Password baru wajib diisi"
    }),
});
