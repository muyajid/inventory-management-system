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
exports.patchNotif = exports.getNotif = exports.createFCMToken = void 0;
const async_handler_exception_1 = require("../exceptions/async-handler.exception");
const auth_util_1 = require("../utils/auth.util");
const notif_service_1 = require("../services/notif.service");
exports.createFCMToken = (0, async_handler_exception_1.asyncHandler)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    const user = (0, auth_util_1.getUserFromJWT)(req);
    const result = yield (0, notif_service_1.saveFCMToken)({
        token: (_a = req.body) === null || _a === void 0 ? void 0 : _a.token,
        userId: user.id,
    });
    return res.status(200).json({
        status: "success",
        statusCode: 200,
        message: "FCM Token succesfully saved",
        data: result,
    });
}));
exports.getNotif = (0, async_handler_exception_1.asyncHandler)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const user = (0, auth_util_1.getUserFromJWT)(req);
    const result = yield (0, notif_service_1.getNotifByUser)({
        userId: user.id,
        role: user.role,
    });
    return res.status(200).json({
        status: "success",
        statusCode: 200,
        message: "Data notifikasi berhasil diambil",
        data: result,
    });
}));
exports.patchNotif = (0, async_handler_exception_1.asyncHandler)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    const result = yield (0, notif_service_1.readNotifById)(encodeURIComponent((_a = req.params) === null || _a === void 0 ? void 0 : _a.id));
    return res.status(200).json({
        status: "success",
        statusCode: 200,
        message: "Notif udah dibaca",
        data: result,
    });
}));
