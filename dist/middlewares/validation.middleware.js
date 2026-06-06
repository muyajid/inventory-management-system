"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateDTO = void 0;
const error_exception_1 = require("../exceptions/error.exception");
const logger_config_1 = __importDefault(require("../configs/logger.config"));
const validateDTO = (schema) => {
    return (req, res, next) => {
        const { error } = schema.validate(req.body, { abortEarly: true, stripUnknown: true });
        if (error) {
            const erorrs = error.details.map((d) => {
                var _a;
                return ({
                    field: (_a = d.context) === null || _a === void 0 ? void 0 : _a.label,
                    message: d.message
                });
            });
            logger_config_1.default.error(`Validation error ${JSON.stringify(erorrs)}`);
            throw (0, error_exception_1.createError)('failed', 400, 'Validasi data gagal', erorrs);
        }
        logger_config_1.default.info('Validation success');
        next();
    };
};
exports.validateDTO = validateDTO;
