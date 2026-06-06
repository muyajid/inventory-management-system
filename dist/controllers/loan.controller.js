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
Object.defineProperty(exports, "__esModule", { value: true });
exports.confirmReturn = exports.getLoan = exports.rejectLoan = exports.acceptLoan = exports.getLoans = exports.createLoan = void 0;
const async_handler_exception_1 = require("../exceptions/async-handler.exception");
const auth_util_1 = require("../utils/auth.util");
const loan_service_1 = require("../services/loan.service");
const error_exception_1 = require("../exceptions/error.exception");
exports.createLoan = (0, async_handler_exception_1.asyncHandler)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const user = (0, auth_util_1.getUserFromJWT)(req);
    if (user.role == "admin" && !req.body.userId) {
        throw (0, error_exception_1.createError)("failed", 400, "userId dibutuhkan");
    }
    const userId = user.role == "admin" ? req.body.userId : user.id;
    const payload = Object.assign(Object.assign({}, req.body), { userId, role: user.role });
    const result = yield (0, loan_service_1.recordLoan)(payload);
    return res.status(201).json({
        status: "success",
        statusCode: 201,
        message: "Berhasil mencatat data peminjaman baru",
        data: result,
    });
}));
exports.getLoans = (0, async_handler_exception_1.asyncHandler)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const user = (0, auth_util_1.getUserFromJWT)(req);
    const result = yield (0, loan_service_1.getAllLoanRecord)(user.role == "admin" ? undefined : user.id);
    return res.status(200).json({
        status: "success",
        statusCode: 200,
        message: "Berhasil mengambil daftar pinjaman barang",
        data: result,
    });
}));
exports.acceptLoan = (0, async_handler_exception_1.asyncHandler)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    const id = encodeURIComponent((_a = req.params) === null || _a === void 0 ? void 0 : _a.loanId);
    if (!id || id == undefined) {
        throw (0, error_exception_1.createError)("failed", 400, "id peminjaman wajib diisi");
    }
    const result = yield (0, loan_service_1.acceptLoanById)(id);
    return res.status(200).json({
        status: "success",
        statusCode: 200,
        message: "Peminjaman barang berhasil disetujui",
        data: result,
    });
}));
exports.rejectLoan = (0, async_handler_exception_1.asyncHandler)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b;
    const payload = {
        loanId: encodeURIComponent((_a = req.params) === null || _a === void 0 ? void 0 : _a.loanId),
        reason: (_b = req.body) === null || _b === void 0 ? void 0 : _b.reason,
    };
    const result = yield (0, loan_service_1.rejectLoanById)(payload);
    return res.status(200).json({
        status: "success",
        statusCode: 200,
        message: "Peminjaman barang berhasil ditolak",
        data: result,
    });
}));
exports.getLoan = (0, async_handler_exception_1.asyncHandler)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    const payload = {
        loanId: encodeURIComponent((_a = req.params) === null || _a === void 0 ? void 0 : _a.loanId),
        role: (0, auth_util_1.getUserFromJWT)(req).role,
    };
    const result = yield (0, loan_service_1.getLoanDetail)(payload);
    return res.status(200).json({
        status: "success",
        statusCode: 200,
        message: "Berhasil mengambil detail peminjaman",
        data: result,
    });
}));
exports.confirmReturn = (0, async_handler_exception_1.asyncHandler)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    const loanId = encodeURIComponent((_a = req.params) === null || _a === void 0 ? void 0 : _a.loanId);
    const result = yield (0, loan_service_1.confirmReturnLoan)(loanId);
    return res.status(200).json({
        status: "success",
        statusCode: 200,
        message: "Pengembalian barang berhasil dikonfirmasi",
        data: result,
    });
}));
