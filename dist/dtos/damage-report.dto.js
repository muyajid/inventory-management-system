"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.patchReportStatusSchema = exports.createReportSchema = void 0;
const joi_1 = __importDefault(require("joi"));
exports.createReportSchema = joi_1.default.object({
    unitId: joi_1.default.string().required().messages({
        "string.empty": "unitId tidak boleh kosong",
        "any.required": "unitId wajib diisi",
    }),
    title: joi_1.default.string().max(200).required().messages({
        "string.max": "title maksimal 200 karakter",
        "string.empty": "title tidak boleh kosong",
        "any.required": "titile wajib diisi",
    }),
});
exports.patchReportStatusSchema = joi_1.default.object({
    status: joi_1.default.string()
        .valid("diproses", "selesai")
        .required()
        .messages({
        "string.empty": "status tidak boleh kosong",
        "any.only": "status harus salah satu dari: pending, diproses, selesai",
        "any.required": "status wajib diisi",
    }),
});
