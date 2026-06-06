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
exports.getProfileById = exports.getUsersList = exports.deleteUserById = exports.createNewUser = void 0;
const logger_config_1 = __importDefault(require("../configs/logger.config"));
const prisma_client_config_1 = __importDefault(require("../configs/prisma-client.config"));
const error_exception_1 = require("../exceptions/error.exception");
const auth_util_1 = require("../utils/auth.util");
const hash_util_1 = require("../utils/hash.util");
const mail_service_1 = require("./mail.service");
const createNewUser = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { username, email, phone, role } = payload;
        const findDuplicateUser = yield prisma_client_config_1.default.user.findFirst({
            where: {
                OR: [{ username }, { email }, { phone }],
            },
        });
        if (findDuplicateUser) {
            const duplicateField = findDuplicateUser.username == username
                ? "username"
                : findDuplicateUser.email == email
                    ? "email"
                    : "no hp";
            logger_config_1.default.warn(`Process failed duplicate filed detected ${duplicateField}`);
            throw (0, error_exception_1.createError)("failed", 409, `${duplicateField} sudah dipakai`);
        }
        const plainPassword = (0, auth_util_1.makeUserPassword)(6);
        const hashedPassword = yield (0, hash_util_1.hashPassword)(plainPassword);
        const newUser = yield prisma_client_config_1.default.user.create({
            data: {
                username,
                email,
                phone,
                password: hashedPassword,
                role,
            },
            select: {
                id: true,
                username: true,
                email: true,
                phone: true,
                role: true,
            },
        });
        yield (0, mail_service_1.sendUserCredential)(username, plainPassword, email);
        return newUser;
    }
    catch (err) {
        logger_config_1.default.error(`User service error ${err.message}`);
        throw err;
    }
});
exports.createNewUser = createNewUser;
const deleteUserById = (userId) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const isUserExist = yield prisma_client_config_1.default.user.findFirst({
            where: { id: userId },
        });
        if (!isUserExist) {
            logger_config_1.default.warn("Process failed user not found");
            throw (0, error_exception_1.createError)("failed", 404, "Akun tidak ditemukan");
        }
        const deleteUserData = yield prisma_client_config_1.default.user.delete({
            where: { id: userId },
        });
        return deleteUserData.username;
    }
    catch (err) {
        logger_config_1.default.error(`User service error: ${err.message}`);
        throw err;
    }
});
exports.deleteUserById = deleteUserById;
const getUsersList = () => __awaiter(void 0, void 0, void 0, function* () {
    try {
        return yield prisma_client_config_1.default.user.findMany({
            select: {
                id: true,
                username: true,
                email: true,
                phone: true,
                role: true,
            },
            orderBy: {
                created_at: 'asc'
            }
        });
    }
    catch (err) {
        logger_config_1.default.error(`User service error: ${err.message}`);
        throw err;
    }
});
exports.getUsersList = getUsersList;
const getProfileById = (userId) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const userProfile = yield prisma_client_config_1.default.user.findFirst({
            where: {
                id: userId,
            },
            select: {
                id: true,
                username: true,
                email: true,
                phone: true,
                role: true,
            },
        });
        if (!userProfile) {
            logger_config_1.default.warn("Process failed user not found");
            throw (0, error_exception_1.createError)("failed", 404, "Akun tidak ditemukan");
        }
        return userProfile;
    }
    catch (err) {
        logger_config_1.default.error(`User service error: ${err.message}`);
        throw err;
    }
});
exports.getProfileById = getProfileById;
