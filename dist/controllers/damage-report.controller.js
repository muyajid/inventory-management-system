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
exports.patchDamageReportStatus = exports.getDamageReports = exports.reportCreate = void 0;
const async_handler_exception_1 = require("../exceptions/async-handler.exception");
const auth_util_1 = require("../utils/auth.util");
const damage_report_service_1 = require("../services/damage-report.service");
exports.reportCreate = (0, async_handler_exception_1.asyncHandler)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const userId = (0, auth_util_1.getUserFromJWT)(req).id;
    const payload = Object.assign({ userId }, req.body);
    const result = yield (0, damage_report_service_1.createDamageReport)(payload);
    return res.status(200).json({
        status: "success",
        statusCode: 200,
        message: "Laporan kerusakan berhasil dibuat",
        data: result,
    });
}));
exports.getDamageReports = (0, async_handler_exception_1.asyncHandler)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const user = (0, auth_util_1.getUserFromJWT)(req);
    const result = yield (0, damage_report_service_1.getAllDamageReport)(user.role == "admin" ? undefined : user.id);
    return res.status(200).json({
        status: "success",
        statusCode: 200,
        message: "Berhasil mengambil data laporan kerusakan",
        data: result,
    });
}));
exports.patchDamageReportStatus = (0, async_handler_exception_1.asyncHandler)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b;
    const payload = {
        id: encodeURIComponent((_a = req.params) === null || _a === void 0 ? void 0 : _a.id),
        status: (_b = req.body) === null || _b === void 0 ? void 0 : _b.status,
    };
    const result = yield (0, damage_report_service_1.updateStatus)(payload);
    return res.status(200).json({
        status: "success",
        statusCode: 200,
        message: `Status laporan berhasil di ubah menjadi ${result.status}`,
        data: result,
    });
}));
