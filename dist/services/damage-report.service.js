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
exports.updateStatus = exports.getAllDamageReport = exports.createDamageReport = void 0;
const logger_config_1 = __importDefault(require("../configs/logger.config"));
const prisma_client_config_1 = __importDefault(require("../configs/prisma-client.config"));
const error_exception_1 = require("../exceptions/error.exception");
const notif_service_1 = require("./notif.service");
const createDamageReport = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b, _c;
    try {
        const [user, unit] = yield Promise.all([
            prisma_client_config_1.default.user.findUnique({ where: { id: payload.userId } }),
            prisma_client_config_1.default.items_Units.findUnique({ where: { id: payload.unitId } }),
        ]);
        if (!user)
            throw (0, error_exception_1.createError)("failed", 404, "User tidak ditemukan");
        if (!unit)
            throw (0, error_exception_1.createError)("failed", 404, "Unit tidak ditemukan");
        const createdReport = yield prisma_client_config_1.default.damageReport.create({
            data: {
                userId: payload.userId,
                itemUnitId: payload.unitId,
                title: payload.title,
            },
            select: {
                id: true,
                status: true,
                user: {
                    select: { id: true, username: true, phone: true },
                },
                unit: {
                    select: { itemUnitCode: true, item: { select: { name: true } } },
                },
                title: true,
            },
        });
        yield (0, notif_service_1.sendNotifToAdmin)({
            title: "Laporan Kerusakan Baru",
            body: `${(_b = (_a = createdReport.user) === null || _a === void 0 ? void 0 : _a.username) !== null && _b !== void 0 ? _b : "User"} melaporkan ${(_c = payload.title) !== null && _c !== void 0 ? _c : "kerusakan"}`,
        });
        return Object.assign(Object.assign({}, createdReport), { unit: {
                itemName: createdReport.unit.item.name,
                itemUnitCode: createdReport.unit.itemUnitCode,
            } });
    }
    catch (err) {
        logger_config_1.default.error(`createDamageReport service error: ${err.message}`);
        throw err;
    }
});
exports.createDamageReport = createDamageReport;
const getAllDamageReport = (userId) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const reports = yield prisma_client_config_1.default.damageReport.findMany({
            where: userId ? { userId } : {},
            select: {
                id: true,
                status: true,
                user: {
                    select: { id: true, username: true, phone: true },
                },
                unit: {
                    select: { itemUnitCode: true, item: { select: { name: true } } },
                },
                title: true,
            },
            orderBy: {
                created_at: "desc",
            },
        });
        return reports.map((d) => ({
            id: d.id,
            title: d.title,
            status: d.status,
            user: d.user,
            unit: {
                itemUnitCode: d.unit.itemUnitCode,
                itemName: d.unit.item.name,
            },
        }));
    }
    catch (err) {
        logger_config_1.default.error(`getAllDamageReport service error: ${err.message}`);
        throw err;
    }
});
exports.getAllDamageReport = getAllDamageReport;
const updateStatus = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const isReportExist = yield prisma_client_config_1.default.damageReport.findUnique({
            where: { id: payload.id },
        });
        if (!isReportExist)
            throw (0, error_exception_1.createError)("failed", 404, "Laporan tidak ditemukan");
        const updatedReport = yield prisma_client_config_1.default.$transaction((tx) => __awaiter(void 0, void 0, void 0, function* () {
            const report = yield tx.damageReport.update({
                where: {
                    id: payload.id,
                },
                data: {
                    status: payload.status,
                },
                select: {
                    id: true,
                    status: true,
                    user: {
                        select: { id: true, username: true, phone: true },
                    },
                    unit: {
                        select: { itemUnitCode: true, item: { select: { name: true } } },
                    },
                    title: true,
                },
            });
            const status = payload.status == "diproses" ? "perbaikan" : "tersedia";
            yield tx.items_Units.update({
                where: {
                    itemUnitCode: report.unit.itemUnitCode,
                },
                data: { status },
            });
            return report;
        }));
        const notif = payload.status == "diproses"
            ? {
                title: "Aduan Diproses",
                body: "Laporan sedang dalam proses penanganan",
                userId: updatedReport.user.id,
                type: "damage",
            }
            : {
                title: "Aduan Selesai Ditangani",
                body: "Laporan sudah selesai ditangani",
                userId: updatedReport.user.id,
                type: "damage",
            };
        yield (0, notif_service_1.sendNotifToUser)(notif);
        return Object.assign(Object.assign({}, updatedReport), { unit: {
                itemName: updatedReport.unit.item.name,
                itemUnitCode: updatedReport.unit.itemUnitCode,
            } });
    }
    catch (err) {
        logger_config_1.default.error(`updateStatus service error: ${err.message}`);
        throw err;
    }
});
exports.updateStatus = updateStatus;
