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
exports.getSummaryData = void 0;
const logger_config_1 = __importDefault(require("../configs/logger.config"));
const prisma_client_config_1 = __importDefault(require("../configs/prisma-client.config"));
const getSummaryData = () => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const totalItem = yield prisma_client_config_1.default.items_Units.count({
            where: { status: "tersedia" },
        });
        const borrowedItem = yield prisma_client_config_1.default.loan.count({
            where: { status: "dipinjam" },
        });
        const damagedItem = yield prisma_client_config_1.default.damageReport.count({
            where: { status: "pending" },
        });
        return {
            totalItem,
            borrowedItem,
            damagedItem,
        };
    }
    catch (err) {
        logger_config_1.default.error(`getSummaryData service error: ${err.message}`);
        throw err;
    }
});
exports.getSummaryData = getSummaryData;
