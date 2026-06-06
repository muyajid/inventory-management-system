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
exports.verifyHash = exports.hashPassword = void 0;
const argon2_1 = __importDefault(require("argon2"));
const hashPassword = (pw) => __awaiter(void 0, void 0, void 0, function* () {
    return argon2_1.default.hash(pw, {
        type: argon2_1.default.argon2d,
        memoryCost: Math.pow(2, 15),
        timeCost: 3,
        parallelism: 1,
    });
});
exports.hashPassword = hashPassword;
const verifyHash = (pwFromDb, pwFromPayload) => __awaiter(void 0, void 0, void 0, function* () {
    return argon2_1.default.verify(pwFromDb, pwFromPayload);
});
exports.verifyHash = verifyHash;
