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
exports.getProfileUser = exports.getUsers = exports.deleteUser = exports.createUser = void 0;
const async_handler_exception_1 = require("../exceptions/async-handler.exception");
const user_service_1 = require("../services/user.service");
const auth_util_1 = require("../utils/auth.util");
exports.createUser = (0, async_handler_exception_1.asyncHandler)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield (0, user_service_1.createNewUser)(req.body);
    return res.status(201).json({
        status: "success",
        statusCode: 200,
        message: "Berhasil menambah pengguna baru",
        data: result,
    });
}));
exports.deleteUser = (0, async_handler_exception_1.asyncHandler)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const userId = encodeURIComponent(req.params.userId);
    const result = yield (0, user_service_1.deleteUserById)(userId);
    return res.status(200).json({
        status: "success",
        statusCode: 200,
        message: `Akun dengan username: ${result} berhasil dihapus`,
    });
}));
exports.getUsers = (0, async_handler_exception_1.asyncHandler)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield (0, user_service_1.getUsersList)();
    return res.status(200).json({
        status: "success",
        statusCode: 200,
        message: "Berhasil mengambil data daftar akun",
        data: result,
    });
}));
exports.getProfileUser = (0, async_handler_exception_1.asyncHandler)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const currentUser = (0, auth_util_1.getUserFromJWT)(req);
    const result = yield (0, user_service_1.getProfileById)(currentUser.id);
    return res.status(200).json({
        status: "success",
        statusCode: 200,
        message: "Berhasil mengambil data profile",
        data: result,
    });
}));
