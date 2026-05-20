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
exports.authResetPassword = exports.authLogin = void 0;
const logger_config_1 = __importDefault(require("../configs/logger.config"));
const prisma_client_config_1 = __importDefault(require("../configs/prisma-client.config"));
const error_exception_1 = require("../exceptions/error.exception");
const auth_util_1 = require("../utils/auth.util");
const hash_util_1 = require("../utils/hash.util");
const authLogin = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const findUser = yield prisma_client_config_1.default.user.findFirst({
            where: { username: payload.username },
        });
        if (!findUser) {
            logger_config_1.default.warn("Process failed user not found");
            throw (0, error_exception_1.createError)("failed", 404, "Username tidak ditemukan");
        }
        const isPasswordValid = yield (0, hash_util_1.verifyHash)(findUser.password, payload.password);
        if (!isPasswordValid) {
            logger_config_1.default.warn("Process failed password is invalid");
            throw (0, error_exception_1.createError)("failed", 401, "Password salah");
        }
        const accesToken = (0, auth_util_1.createAccesToken)(findUser.id, findUser.username, findUser.role);
        return {
            accesToken,
            role: findUser.role,
        };
    }
    catch (err) {
        logger_config_1.default.error(`Auth login error: ${err.message}`);
        throw err;
    }
});
exports.authLogin = authLogin;
const authResetPassword = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const isUserExist = yield prisma_client_config_1.default.user.findFirst({
            where: {
                id: payload.userId,
            },
        });
        if (!isUserExist) {
            logger_config_1.default.warn("Process failed user not found");
            throw (0, error_exception_1.createError)("failed", 404, "Akun tidak ditemukan");
        }
        const isPasswordCorect = yield (0, hash_util_1.verifyHash)(isUserExist.password, payload.passwordLama);
        if (!isPasswordCorect) {
            logger_config_1.default.warn("Process failed password incorect");
            throw (0, error_exception_1.createError)("failed", 401, "Password lama salah");
        }
        const hashedNewPassword = yield (0, hash_util_1.hashPassword)(payload.passwordBaru);
        yield prisma_client_config_1.default.user.update({
            where: { id: payload.userId },
            data: {
                password: hashedNewPassword,
            },
        });
        return "Password berhasil diubah";
    }
    catch (err) {
        logger_config_1.default.error(`Auth reset password error: ${err.message}`);
        throw err;
    }
});
exports.authResetPassword = authResetPassword;
