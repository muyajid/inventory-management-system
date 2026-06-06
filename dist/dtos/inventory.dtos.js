"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.putItemAvalibleSchema = exports.updateItemSchema = exports.unitStatusSchema = exports.itemSchema = exports.locationSchema = exports.categorySchema = void 0;
const joi_1 = __importDefault(require("joi"));
exports.categorySchema = joi_1.default.object({
    categoryName: joi_1.default.string().max(20).required().messages({
        "string.empty": "Category name tidak boleh kosong",
        "string.max": "Category name maksimal 20 karakter",
        "any.required": "Category name wajib diisi",
    }),
});
exports.locationSchema = joi_1.default.object({
    locationName: joi_1.default.string().max(20).required().messages({
        "string.empty": "Location name tidak boleh kosong",
        "string.max": "Location name maksimal 20 karakter",
        "any.required": "Location name wajib diisi",
    }),
});
exports.itemSchema = joi_1.default.object({
    name: joi_1.default.string().min(3).max(50).required().messages({
        "string.empty": "name tidak boleh kosong",
        "string.min": "name minimal 3 karakter",
        "string.max": "name maksimal 50 karakter",
        "any.required": "name wajib diisi",
    }),
    description: joi_1.default.string().max(100).allow("", null).messages({
        "string.max": "description maksimal 100 karakter",
    }),
    categoryId: joi_1.default.string().required().messages({
        "string.empty": "categoryId tidak boleh kosong",
        "any.required": "categoryId wajib diisi",
    }),
    locationId: joi_1.default.string().required().messages({
        "string.empty": "locationId tidak boleh kosong",
        "any.required": "locationId wajib diisi",
    }),
    initialStock: joi_1.default.number().integer().min(1).required().messages({
        "number.base": "unitAwal harus angka",
        "number.min": "unitAwal minimal 1",
        "any.required": "unitAwal wajib diisi",
    }),
});
exports.unitStatusSchema = joi_1.default.object({
    status: joi_1.default.string()
        .valid("tersedia", "perbaikan")
        .required()
        .messages({
        "any.required": `"status" wajib diisi`,
        "any.only": `Harus salah satu dari: tersedia, perbaikan`,
    }),
});
exports.updateItemSchema = joi_1.default.object({
    name: joi_1.default.string().min(3).max(50).messages({
        "string.empty": "name tidak boleh kosong",
        "string.min": "name minimal 3 karakter",
        "string.max": "name maksimal 50 karakter",
        "any.required": "name wajib diisi",
    }),
    description: joi_1.default.string().max(100).allow("", null).messages({
        "string.max": "description maksimal 100 karakter",
    }),
    categoryId: joi_1.default.string().messages({
        "string.empty": "categoryId tidak boleh kosong",
    }),
    locationId: joi_1.default.string().messages({
        "string.empty": "locationId tidak boleh kosong",
    }),
});
exports.putItemAvalibleSchema = joi_1.default.object({
    isAvalible: joi_1.default.boolean().required().messages({
        "boolean.base": "isAvalible harus boolean",
        "any.required": "isAvalible wajib diisi",
    }),
});
