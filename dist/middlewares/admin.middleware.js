"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.adminMiddleware = void 0;
const logger_config_1 = __importDefault(require("../configs/logger.config"));
const error_exception_1 = require("../exceptions/error.exception");
const auth_util_1 = require("../utils/auth.util");
const adminMiddleware = (req, _, next) => {
    const currentUser = (0, auth_util_1.getUserFromJWT)(req);
    if (currentUser.role !== "admin") {
        logger_config_1.default.error("Process failed unauthorized role is not admin");
        next((0, error_exception_1.createError)("failed", 403, "Kamu bukan admin"));
    }
    next();
};
exports.adminMiddleware = adminMiddleware;
