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
exports.patchLocationById = exports.getAllLocation = exports.addNewLocation = void 0;
const logger_config_1 = __importDefault(require("../../configs/logger.config"));
const prisma_client_config_1 = __importDefault(require("../../configs/prisma-client.config"));
const error_exception_1 = require("../../exceptions/error.exception");
const addNewLocation = (locationName) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const isLocationExist = yield prisma_client_config_1.default.location.findUnique({
            where: { locationName },
        });
        if (isLocationExist)
            throw (0, error_exception_1.createError)("failed", 409, "Lokasi sudah ada");
        return yield prisma_client_config_1.default.location.create({
            data: { locationName },
            select: { id: true, locationName: true, isActive: true },
        });
    }
    catch (err) {
        logger_config_1.default.error(`addNewLocation service error: ${err.message}`);
        throw err;
    }
});
exports.addNewLocation = addNewLocation;
const getAllLocation = () => __awaiter(void 0, void 0, void 0, function* () {
    try {
        return yield prisma_client_config_1.default.location.findMany({
            select: { id: true, locationName: true, isActive: true },
            orderBy: {
                created_at: "desc",
            },
        });
    }
    catch (err) {
        logger_config_1.default.error(`getAllLocation service error: ${err.message}`);
        throw err;
    }
});
exports.getAllLocation = getAllLocation;
const patchLocationById = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const isLocationExist = yield prisma_client_config_1.default.location.findUnique({
            where: {
                id: payload.id,
            },
        });
        if (!isLocationExist)
            throw (0, error_exception_1.createError)("failed", 404, "Location tidak ditemukan");
        if (payload.isActive === false) {
            const activeLoan = yield prisma_client_config_1.default.loan.count({
                where: {
                    status: {
                        in: ["pending", "dipinjam"],
                    },
                    unit: {
                        item: {
                            locationId: payload.id,
                        },
                    },
                },
            });
            if (activeLoan > 0)
                throw (0, error_exception_1.createError)("failed", 400, "Location tidak bisa di non aktifkan, masih ada unit yang dipinjam");
        }
        const dataToUpdate = {};
        if (payload.locationName !== undefined)
            dataToUpdate.locationName = payload.locationName;
        if (payload.isActive !== undefined)
            dataToUpdate.isActive = payload.isActive;
        return yield prisma_client_config_1.default.location.update({
            where: { id: payload.id },
            data: dataToUpdate,
            select: {
                id: true,
                locationName: true,
                isActive: true,
            },
        });
    }
    catch (err) {
        logger_config_1.default.error(`patchLocationById service error: ${err.message}`);
        throw err;
    }
});
exports.patchLocationById = patchLocationById;
