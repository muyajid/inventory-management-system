"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authMiddleware = void 0;
const logger_config_1 = __importDefault(require("../configs/logger.config"));
const error_exception_1 = require("../exceptions/error.exception");
const auth_util_1 = require("../utils/auth.util");
const authMiddleware = (req, _, next) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader) {
            logger_config_1.default.warn("Process failed authorization header is not found");
            return next((0, error_exception_1.createError)("failed", 401, "Token autentikasi dibutuhkan!"));
        }
        if (!(authHeader === null || authHeader === void 0 ? void 0 : authHeader.startsWith('Bearer '))) {
            logger_config_1.default.warn("Process failed invalid format auth header");
            return next((0, error_exception_1.createError)("failed", 401, "Format token tidak valid gunakan Bearer <token>"));
        }
        const bearerToken = authHeader === null || authHeader === void 0 ? void 0 : authHeader.split(" ")[1];
        if (!bearerToken) {
            logger_config_1.default.warn("Process failed token is not found");
            return next((0, error_exception_1.createError)("failed", 401, "JWT token tidak ditemukan!"));
        }
        const verifiedToken = (0, auth_util_1.verifyAccesToken)(bearerToken);
        if (!verifiedToken || verifiedToken == null) {
            return next((0, error_exception_1.createError)("failed", 401, "Token tidak valid atau sudah kadaluwarsa"));
        }
        // @ts-ignore
        req.user = verifiedToken;
        logger_config_1.default.info(`Welcome: ${verifiedToken === null || verifiedToken === void 0 ? void 0 : verifiedToken.username} role: ${verifiedToken === null || verifiedToken === void 0 ? void 0 : verifiedToken.role}`);
        next();
    }
    catch (err) {
        logger_config_1.default.error(`Auth middleware error ${err.message}`);
        next(err);
    }
};
exports.authMiddleware = authMiddleware;
