"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createError = exports.isPrismaError = exports.isAppError = void 0;
const client_1 = require("@prisma/client");
class AppError extends Error {
    constructor(status, statusCode, message, error = null) {
        super(message);
        this.status = status;
        this.statusCode = statusCode;
        this.error = error;
    }
}
const isAppError = (err) => {
    return err instanceof AppError;
};
exports.isAppError = isAppError;
const isPrismaError = (err) => {
    return (err instanceof client_1.Prisma.PrismaClientKnownRequestError ||
        err instanceof client_1.Prisma.PrismaClientUnknownRequestError ||
        err instanceof client_1.Prisma.PrismaClientValidationError ||
        err instanceof client_1.Prisma.PrismaClientRustPanicError ||
        err instanceof client_1.Prisma.PrismaClientInitializationError);
};
exports.isPrismaError = isPrismaError;
const createError = (status, statusCode, message, error = null) => {
    return new AppError(status, statusCode, message, error);
};
exports.createError = createError;
