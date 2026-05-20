"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getUserFromJWT = exports.verifyAccesToken = exports.createAccesToken = exports.makeUserPassword = void 0;
const logger_config_1 = __importDefault(require("../configs/logger.config"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const makeUserPassword = (length) => {
    let rawPassword = "";
    const char = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    for (let i = 0; i < length; i++) {
        rawPassword += char.charAt(Math.floor(Math.random() * char.length));
    }
    return rawPassword;
};
exports.makeUserPassword = makeUserPassword;
const JWT_SECRET = String(process.env.JWT_SECRET);
const JWT_EXPIRE = process.env.JWT_EXPIRES;
const createAccesToken = (userId, username, role) => {
    try {
        const token = jsonwebtoken_1.default.sign({
            id: userId,
            username,
            role,
        }, JWT_SECRET, { expiresIn: JWT_EXPIRE });
        return token;
    }
    catch (err) {
        logger_config_1.default.error(`create acces token error: ${err.message}`);
        throw err;
    }
};
exports.createAccesToken = createAccesToken;
const verifyAccesToken = (token) => {
    try {
        const decodeToken = jsonwebtoken_1.default.verify(token, JWT_SECRET);
        return decodeToken;
    }
    catch (err) {
        logger_config_1.default.error(`Failed to verify acces token ${err.message}`);
        return null;
    }
};
exports.verifyAccesToken = verifyAccesToken;
;
const getUserFromJWT = (req) => {
    return req.user;
};
exports.getUserFromJWT = getUserFromJWT;
