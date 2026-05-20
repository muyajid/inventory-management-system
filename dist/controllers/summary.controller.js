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
exports.getSummary = void 0;
const async_handler_exception_1 = require("../exceptions/async-handler.exception");
const summary_service_1 = require("../services/summary.service");
exports.getSummary = (0, async_handler_exception_1.asyncHandler)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield (0, summary_service_1.getSummaryData)();
    return res.status(200).json({
        status: 'success',
        statusCode: 200,
        message: 'Berhasil mengambil ringkasan inventaris',
        data: result
    });
}));
