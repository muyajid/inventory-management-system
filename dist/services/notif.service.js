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
exports.readNotifById = exports.getNotifByUser = exports.sendNotifToUser = exports.sendNotifToAdmin = exports.saveFCMToken = void 0;
const firebase_config_1 = __importDefault(require("../configs/firebase.config"));
const logger_config_1 = __importDefault(require("../configs/logger.config"));
const prisma_client_config_1 = __importDefault(require("../configs/prisma-client.config"));
const error_exception_1 = require("../exceptions/error.exception");
const saveFCMToken = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        return prisma_client_config_1.default.fCM_Token.upsert({
            where: { token: payload.token },
            update: {
                user_id: payload.userId,
                token: payload.token,
            },
            create: {
                user_id: payload.userId,
                token: payload.token,
            },
            select: {
                id: true,
            },
        });
    }
    catch (err) {
        logger_config_1.default.error(`saveFCMToken service error: ${err.message}`);
    }
});
exports.saveFCMToken = saveFCMToken;
const sendNotifToAdmin = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    try {
        const token = yield prisma_client_config_1.default.fCM_Token.findMany({
            where: {
                user: {
                    role: "admin",
                },
            },
            select: {
                user_id: true,
                token: true,
            },
        });
        if (token.length === 0) {
            logger_config_1.default.error(`No FCM token`);
            return;
        }
        const message = {
            notification: {
                title: payload.title,
                body: payload.body,
            },
            data: {
                loanId: String((_a = payload.loanId) !== null && _a !== void 0 ? _a : ""),
            },
            tokens: token.map((t) => t.token),
        };
        yield firebase_config_1.default.messaging().sendEachForMulticast(message);
        const uniqueUserIds = [...new Set(token.map((t) => t.user_id))];
        yield prisma_client_config_1.default.notifications.createMany({
            data: uniqueUserIds.map((user) => ({
                title: payload.title,
                body: payload.body,
                user_id: user,
            })),
        });
        logger_config_1.default.info(`notification succesfully send to all admin`);
    }
    catch (err) {
        logger_config_1.default.error(`sendNotifToAdmin service error: ${err.message}`);
    }
});
exports.sendNotifToAdmin = sendNotifToAdmin;
const sendNotifToUser = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const tokenData = yield prisma_client_config_1.default.fCM_Token.findFirst({
            where: { user_id: payload.userId },
            orderBy: {
                created_at: "desc",
            },
            select: {
                token: true,
                user_id: true,
            },
        });
        console.log(`TOken user ${tokenData === null || tokenData === void 0 ? void 0 : tokenData.token}`);
        if (!tokenData) {
            logger_config_1.default.warn("No FCM token");
            return;
        }
        const message = {
            notification: {
                title: payload.title,
                body: payload.body,
            },
            data: {
                loanId: String(payload.loanId),
                role: String(payload.type),
            },
            token: tokenData.token,
        };
        yield firebase_config_1.default.messaging().send(message);
        yield prisma_client_config_1.default.notifications.create({
            data: {
                title: payload.title,
                body: payload.body,
                user_id: tokenData.user_id,
            },
        });
        logger_config_1.default.info(`notification succesfully send to user`);
    }
    catch (err) {
        logger_config_1.default.error(`sendNotifToUser service error: ${err.message}`);
    }
});
exports.sendNotifToUser = sendNotifToUser;
const getNotifByUser = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        return yield prisma_client_config_1.default.notifications.findMany({
            where: payload.role === "admin"
                ? {
                    user: {
                        role: "admin",
                    },
                    isRead: false,
                }
                : {
                    user_id: payload.userId,
                    isRead: false,
                },
            select: {
                id: true,
                title: true,
                body: true,
                isRead: true,
            },
            orderBy: {
                created_at: "desc",
            },
            take: 10
        });
    }
    catch (err) {
        logger_config_1.default.error(`getNotifById service error: ${err.message}`);
        throw err;
    }
});
exports.getNotifByUser = getNotifByUser;
const readNotifById = (id) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        return yield prisma_client_config_1.default.$transaction((tx) => __awaiter(void 0, void 0, void 0, function* () {
            const isNotifExist = yield tx.notifications.findUnique({
                where: { id }
            });
            if (!isNotifExist)
                throw (0, error_exception_1.createError)('failed', 404, 'Notif tidak ditemukan');
            return yield prisma_client_config_1.default.notifications.update({
                where: { id },
                data: {
                    isRead: true
                },
                select: {
                    id: true,
                    title: true,
                    body: true,
                    isRead: true
                }
            });
        }));
    }
    catch (err) {
        logger_config_1.default.error(`readNNotifById service error: ${err.message}`);
        throw err;
    }
});
exports.readNotifById = readNotifById;
