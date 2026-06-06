"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.loanSchema = void 0;
const joi_1 = __importDefault(require("joi"));
exports.loanSchema = joi_1.default.object({
    unitId: joi_1.default.string().required().messages({
        "string.empty": "unitId tidak boleh kosong",
        "any.required": "unitId wajib diisi",
    }),
    userId: joi_1.default.string().messages({
        "string.empty": "userId tidak boleh kosong"
    }),
    purpose: joi_1.default.string().required().messages({
        "string.empty": "purpose tidak boleh kosong",
        "any.required": "purpose wajib diisi",
    }),
    borrowedDate: joi_1.default.date().required().messages({
        "date.base": "borrowedDate harus berupa tanggal",
        "any.required": "borrowedDate wajib diisi",
    }),
    returnDate: joi_1.default.date().required().messages({
        "date.base": "returnDate harus berupa tanggal",
        "any.required": "returnDate wajib diisi",
    }),
});
