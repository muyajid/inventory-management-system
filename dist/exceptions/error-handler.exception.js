"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = errorHandler;
const error_exception_1 = require("./error.exception");
const logger_config_1 = __importDefault(require("../configs/logger.config"));
function errorHandler(err, _, res, next) {
    if ((0, error_exception_1.isAppError)(err)) {
        return res.status(err.statusCode || 500).json({
            status: err.status,
            statusCode: err.statusCode,
            message: err.message,
            errors: err.error || null,
        });
    }
    if ((0, error_exception_1.isPrismaError)(err)) {
        return res.status(500).json({
            status: 'failed',
            statusCode: 500,
            message: `Database error kontak developer untuk perbaikan`
        });
    }
    ;
    logger_config_1.default.error(`Internal server error - ${err.message}`);
    return res.status(500).json({
        status: "failed",
        statusCode: 500,
        message: "Internal server error",
    });
}
