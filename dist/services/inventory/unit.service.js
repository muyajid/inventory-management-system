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
exports.getUnitSchedule = exports.updateUnitById = exports.addNewUnit = void 0;
const logger_config_1 = __importDefault(require("../../configs/logger.config"));
const prisma_client_config_1 = __importDefault(require("../../configs/prisma-client.config"));
const error_exception_1 = require("../../exceptions/error.exception");
const inventory_util_1 = require("../../utils/inventory.util");
const loan_util_1 = require("../../utils/loan.util");
const addNewUnit = (itemId) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const isItemExist = yield prisma_client_config_1.default.item.findUnique({
            where: { id: itemId },
            select: { itemCode: true },
        });
        if (!isItemExist)
            throw (0, error_exception_1.createError)("failed", 404, "Barang tidak ditemukan");
        const lastUnit = yield prisma_client_config_1.default.items_Units.findFirst({
            where: { itemId },
            orderBy: {
                sequence: "desc",
            },
            select: {
                sequence: true,
            },
        });
        let nextNumber = lastUnit ? lastUnit.sequence + 1 : 1;
        const itemUnitCode = (0, inventory_util_1.makeUnitCode)(isItemExist.itemCode, nextNumber);
        return yield prisma_client_config_1.default.items_Units.create({
            data: {
                itemId,
                itemUnitCode,
                sequence: nextNumber,
            },
            select: {
                id: true,
                itemUnitCode: true,
                status: true,
            },
        });
    }
    catch (err) {
        logger_config_1.default.error(`addNewUnit service error: ${err.message}`);
        throw err;
    }
});
exports.addNewUnit = addNewUnit;
const updateUnitById = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const isUnitExist = yield prisma_client_config_1.default.items_Units.findUnique({
            where: { id: payload.id },
        });
        if (!isUnitExist)
            throw (0, error_exception_1.createError)("failed", 404, "Unit barang tidak ditemukan");
        return yield prisma_client_config_1.default.items_Units.update({
            where: { id: payload.id },
            data: {
                status: payload.status,
            },
            select: {
                id: true,
                itemUnitCode: true,
                status: true,
            },
        });
    }
    catch (err) {
        logger_config_1.default.error(`updateUnitById service error: ${err.message}`);
        throw err;
    }
});
exports.updateUnitById = updateUnitById;
const getUnitSchedule = (unitId) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const isUnitExist = yield prisma_client_config_1.default.items_Units.findUnique({
            where: {
                id: unitId,
            },
        });
        if (!isUnitExist)
            throw (0, error_exception_1.createError)("failed", 404, "Unit tidak ditemukan");
        const schedules = yield prisma_client_config_1.default.loan.findMany({
            where: {
                unitId,
                status: {
                    in: ["dipinjam", "pending"],
                },
            },
            select: {
                id: true,
                borrowedDate: true,
                returnDate: true,
                status: true,
            },
        });
        return schedules.map((d) => ({
            id: d.id,
            borrowedDate: (0, loan_util_1.formatDate)(d.borrowedDate),
            returnDate: (0, loan_util_1.formatDate)(d.returnDate),
            status: d.status == "pending" ? "dibooking" : "dipinjam",
        }));
    }
    catch (err) {
        logger_config_1.default.error(`getUnitSchedule service error: ${err.message}`);
        throw err;
    }
});
exports.getUnitSchedule = getUnitSchedule;
