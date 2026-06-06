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
exports.gracefulShutdown = void 0;
const logger_config_1 = __importDefault(require("../configs/logger.config"));
const prisma_client_config_1 = __importDefault(require("../configs/prisma-client.config"));
const gracefulShutdown = (server) => {
    const shutdown = (signal) => {
        logger_config_1.default.info(`Signal received. Shuting down server...`);
        server.close(() => __awaiter(void 0, void 0, void 0, function* () {
            try {
                yield prisma_client_config_1.default.$disconnect();
                logger_config_1.default.info('Prisma disconnected');
                process.exit(0);
            }
            catch (err) {
                logger_config_1.default.info(`Failed to disconnect Prisma err: ${err.message}`);
                process.exit(1);
            }
        }));
    };
    process.on("SIGINT", () => shutdown("SIGINT"));
    process.on("SIGTERM", () => shutdown("SIGTERM"));
};
exports.gracefulShutdown = gracefulShutdown;
