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
exports.resetPassword = exports.login = void 0;
const async_handler_exception_1 = require("../exceptions/async-handler.exception");
const auth_service_1 = require("../services/auth.service");
const auth_util_1 = require("../utils/auth.util");
exports.login = (0, async_handler_exception_1.asyncHandler)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield (0, auth_service_1.authLogin)(req === null || req === void 0 ? void 0 : req.body);
    return res.status(200).json({
        status: "success",
        statusCode: 200,
        message: "Login berhasil",
        data: result,
    });
}));
exports.resetPassword = (0, async_handler_exception_1.asyncHandler)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const getUserId = (0, auth_util_1.getUserFromJWT)(req);
    const result = yield (0, auth_service_1.authResetPassword)(Object.assign(Object.assign({}, req.body), { userId: getUserId.id }));
    return res.status(200).json({
        status: "success",
        statusCode: 200,
        message: result,
    });
}));
