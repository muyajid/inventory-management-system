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
exports.updateCategoryById = exports.getAllCategory = exports.addNewCategory = void 0;
const logger_config_1 = __importDefault(require("../../configs/logger.config"));
const prisma_client_config_1 = __importDefault(require("../../configs/prisma-client.config"));
const error_exception_1 = require("../../exceptions/error.exception");
const addNewCategory = (categoryName) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const isCategoryExist = yield prisma_client_config_1.default.category.findUnique({
            where: { categoryName },
        });
        if (isCategoryExist)
            throw (0, error_exception_1.createError)("failed", 409, "Category sudah ada");
        return yield prisma_client_config_1.default.category.create({
            data: { categoryName },
            select: { id: true, categoryName: true },
        });
    }
    catch (err) {
        logger_config_1.default.error(`addNewCategory service error ${err.message}`);
        throw err;
    }
});
exports.addNewCategory = addNewCategory;
const getAllCategory = () => __awaiter(void 0, void 0, void 0, function* () {
    try {
        return yield prisma_client_config_1.default.category.findMany({
            select: { id: true, categoryName: true },
            orderBy: {
                created_at: 'desc'
            }
        });
    }
    catch (err) {
        logger_config_1.default.error(`getAllCategory service error: ${err.message}`);
        throw err;
    }
});
exports.getAllCategory = getAllCategory;
const updateCategoryById = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const isCategoryExist = yield prisma_client_config_1.default.category.findUnique({
            where: { id: payload.id },
        });
        if (!isCategoryExist)
            throw (0, error_exception_1.createError)("failed", 404, "Category tidak ditemukan");
        return yield prisma_client_config_1.default.category.update({
            where: { id: payload.id },
            data: { categoryName: payload.categoryName },
            select: { id: true, categoryName: true },
        });
    }
    catch (err) {
        logger_config_1.default.error(`updateCategoryById service error: ${err.message}`);
        throw err;
    }
});
exports.updateCategoryById = updateCategoryById;
