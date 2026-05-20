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
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.confirmReturnLoan = exports.getLoanDetail = exports.rejectLoanById = exports.acceptLoanById = exports.getAllLoanRecord = exports.recordLoan = void 0;
const logger_config_1 = __importDefault(require("../configs/logger.config"));
const prisma_client_config_1 = __importDefault(require("../configs/prisma-client.config"));
const error_exception_1 = require("../exceptions/error.exception");
const loan_util_1 = require("../utils/loan.util");
const notif_service_1 = require("./notif.service");
const recordLoan = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const now = new Date();
        const borrowedDate = new Date(payload.borrowedDate);
        const returnDate = new Date(payload.returnDate);
        if (borrowedDate < now) {
            throw (0, error_exception_1.createError)("failed", 400, "Tanggal pinjam tidak boleh sebelum hari ini");
        }
        if (returnDate < borrowedDate) {
            throw (0, error_exception_1.createError)("failed", 400, "Tanggal kembali tidak valid");
        }
        const { role } = payload, anotherData = __rest(payload, ["role"]);
        console.log(role);
        const isUserExist = yield prisma_client_config_1.default.user.findUnique({
            where: {
                id: payload.userId,
            },
        });
        if (!isUserExist)
            throw (0, error_exception_1.createError)("failed", 404, "User tidak ditemukan");
        const loanStatus = role == "admin" ? "dipinjam" : "pending";
        const loan = yield prisma_client_config_1.default.$transaction((tx) => __awaiter(void 0, void 0, void 0, function* () {
            const unit = yield tx.items_Units.findUnique({
                where: {
                    id: payload.unitId,
                },
                select: {
                    status: true,
                },
            });
            if (!unit)
                throw (0, error_exception_1.createError)("failed", 404, "Unit tidak ditemukan");
            if (unit.status !== "tersedia") {
                throw (0, error_exception_1.createError)("failed", 400, `Unit sedang dalam ${unit.status}`);
            }
            const conflictLoan = yield tx.loan.findFirst({
                where: {
                    unitId: payload.unitId,
                    status: {
                        in: ["pending", "dipinjam"],
                    },
                    AND: [
                        {
                            borrowedDate: {
                                lte: returnDate,
                            },
                        },
                        {
                            returnDate: {
                                gte: borrowedDate,
                            },
                        },
                    ],
                },
                select: {
                    status: true,
                },
            });
            if (conflictLoan) {
                const status = conflictLoan.status == "pending" ? "dibooking" : "dipinjam";
                throw (0, error_exception_1.createError)("failed", 400, `Unit sudah ${status} pada tanggal tersebut`);
            }
            const createdLoan = yield tx.loan.create({
                data: Object.assign(Object.assign({}, anotherData), { borrowedDate,
                    returnDate, status: loanStatus, loanCode: (0, loan_util_1.makeLoanCode)() }),
                select: {
                    id: true,
                    loanCode: true,
                    status: true,
                    user: {
                        select: {
                            username: true,
                            phone: true,
                        },
                    },
                    unit: {
                        select: {
                            itemUnitCode: true,
                            status: true,
                            item: {
                                select: {
                                    name: true,
                                },
                            },
                        },
                    },
                    borrowedDate: true,
                    returnDate: true,
                },
            });
            return createdLoan;
        }));
        if (role == "user") {
            console.log("Oke oke");
            yield (0, notif_service_1.sendNotifToAdmin)({
                title: "Pengajuan Pinjaman Baru",
                body: `${loan.user.username} mengajukan pinjam ${loan.unit.item.name} untuk tanggal ${(0, loan_util_1.formatDate)(loan.borrowedDate)}`,
                loanId: loan.id,
            });
        }
        return Object.assign(Object.assign({}, loan), { borrowedDate: (0, loan_util_1.formatDate)(loan.borrowedDate), returnDate: (0, loan_util_1.formatDate)(loan.returnDate) });
    }
    catch (err) {
        logger_config_1.default.error(`recordLoan service error: ${err.message}`);
        throw err;
    }
});
exports.recordLoan = recordLoan;
const getAllLoanRecord = (userId) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const loans = yield prisma_client_config_1.default.loan.findMany({
            where: userId ? { userId } : {},
            select: {
                id: true,
                loanCode: true,
                user: {
                    select: { username: true, phone: true },
                },
                unit: {
                    select: {
                        id: true,
                        itemUnitCode: true,
                        status: true,
                        item: { select: { name: true } },
                    },
                },
                borrowedDate: true,
                returnDate: true,
                status: true,
            },
            orderBy: {
                created_at: "desc",
            },
        });
        return loans.map((l) => (Object.assign(Object.assign({}, l), { borrowedDate: l.borrowedDate.toISOString(), returnDate: l.returnDate.toISOString(), status: (0, loan_util_1.getLoanStatus)({ status: l.status, returnDate: l.returnDate }) })));
    }
    catch (err) {
        logger_config_1.default.error(`getAllLoanRecord service error: ${err.message}`);
        throw err;
    }
});
exports.getAllLoanRecord = getAllLoanRecord;
const acceptLoanById = (loanId) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const isLoanExist = yield prisma_client_config_1.default.loan.findUnique({
            where: {
                id: loanId,
            },
            select: {
                unitId: true,
            },
        });
        if (!isLoanExist)
            throw (0, error_exception_1.createError)("failed", 404, "Data peminjaman tidak ditemukan");
        const acceptedLoan = yield prisma_client_config_1.default.loan.update({
            where: {
                id: loanId,
            },
            data: {
                status: "dipinjam",
            },
            select: {
                id: true,
                loanCode: true,
                user: {
                    select: { id: true, username: true, phone: true },
                },
                unit: {
                    select: {
                        itemUnitCode: true,
                        status: true,
                        item: { select: { id: true, name: true, locationId: true } },
                    },
                },
                borrowedDate: true,
                returnDate: true,
                status: true,
            },
        });
        const unitLocation = yield prisma_client_config_1.default.location.findUnique({
            where: {
                id: acceptedLoan.unit.item.locationId,
            },
            select: {
                locationName: true,
            },
        });
        (0, notif_service_1.sendNotifToUser)({
            title: "Pengajuan Disetujui",
            body: `Barang "${acceptedLoan.unit.item.name}" sudah bisa diambil di "${unitLocation === null || unitLocation === void 0 ? void 0 : unitLocation.locationName}"`,
            userId: acceptedLoan.user.id,
            type: "loan",
        });
        return Object.assign(Object.assign({}, acceptedLoan), { borrowedDate: (0, loan_util_1.formatDate)(acceptedLoan.borrowedDate), returnDate: (0, loan_util_1.formatDate)(acceptedLoan.returnDate) });
    }
    catch (err) {
        logger_config_1.default.error(`acceptLoanById service error: ${err.message}`);
        throw err;
    }
});
exports.acceptLoanById = acceptLoanById;
const rejectLoanById = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const isLoanExist = yield prisma_client_config_1.default.loan.findUnique({
            where: {
                id: payload.loanId,
            },
            select: {
                unitId: true,
            },
        });
        if (!isLoanExist)
            throw (0, error_exception_1.createError)("failed", 404, "Data peminjaman tidak ditemukan");
        const rejectedLoan = yield prisma_client_config_1.default.loan.update({
            where: {
                id: payload.loanId,
            },
            data: {
                status: "ditolak",
            },
            select: {
                id: true,
                loanCode: true,
                status: true,
                user: { select: { id: true } },
            },
        });
        const reason = payload.reason || "Ditolak tanpa alasan";
        (0, notif_service_1.sendNotifToUser)({
            title: "Pengajuan Ditolak",
            body: reason,
            userId: rejectedLoan.user.id,
            type: "loan",
        });
        return Object.assign(Object.assign({}, rejectedLoan), { reason: reason });
    }
    catch (err) {
        logger_config_1.default.error(`rejectLoanById service error: ${err.message}`);
        throw err;
    }
});
exports.rejectLoanById = rejectLoanById;
const getLoanDetail = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const loan = yield prisma_client_config_1.default.loan.findFirst({
            where: { id: payload.loanId },
            select: {
                id: true,
                status: true,
                loanCode: true,
                borrowedDate: true,
                returnDate: true,
                purpose: true,
                user: {
                    select: {
                        username: true,
                        phone: true,
                    },
                },
                unit: {
                    select: {
                        id: true,
                        itemUnitCode: true,
                        status: true,
                        item: {
                            select: {
                                name: true,
                                image: {
                                    select: { imageUrl: true },
                                },
                                location: {
                                    select: { locationName: true },
                                },
                            },
                        },
                    },
                },
            },
        });
        if (!loan)
            throw (0, error_exception_1.createError)("failed", 404, "Data peminjaman tidak ditemukan");
        return (0, loan_util_1.mapLoanDetail)(loan, payload.role);
    }
    catch (err) {
        logger_config_1.default.error(`getLoanDetail service error: ${err.message}`);
        throw err;
    }
});
exports.getLoanDetail = getLoanDetail;
const confirmReturnLoan = (loanId) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const isLoanExist = yield prisma_client_config_1.default.loan.findUnique({
            where: { id: loanId },
        });
        if (!isLoanExist)
            throw (0, error_exception_1.createError)("failed", 404, "Data peminjaman tidak ditemukan");
        if (isLoanExist.status !== "dipinjam") {
            throw (0, error_exception_1.createError)("failed", 400, "Peminjaman ini belum di konfirmasi");
        }
        const confirmed = yield prisma_client_config_1.default.$transaction((tx) => __awaiter(void 0, void 0, void 0, function* () {
            yield tx.items_Units.update({
                where: { id: isLoanExist.unitId },
                data: {
                    status: "tersedia",
                },
            });
            return yield tx.loan.update({
                where: { id: loanId },
                data: {
                    status: "dikembalikan",
                },
                select: {
                    id: true,
                    loanCode: true,
                },
            });
        }));
        return Object.assign(Object.assign({}, confirmed), { returnedAt: (0, loan_util_1.formatDate)(new Date()) });
    }
    catch (err) {
        logger_config_1.default.error(`confirmReturnLoan service error: ${err.message}`);
        throw err;
    }
});
exports.confirmReturnLoan = confirmReturnLoan;
