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
exports.sendUserCredential = exports.sendMail = void 0;
const logger_config_1 = __importDefault(require("../configs/logger.config"));
const mail_config_1 = require("../configs/mail.config");
const error_exception_1 = require("../exceptions/error.exception");
const sendMail = (to, subject, htmlContent) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const mailOption = {
            from: process.env.GMAIL_USER,
            to,
            subject,
            html: htmlContent,
        };
        yield mail_config_1.transporter.sendMail(mailOption);
        logger_config_1.default.info(`Email send to: ${to}`);
    }
    catch (err) {
        logger_config_1.default.error(`Node mailer error ${err.message}`);
        throw (0, error_exception_1.createError)("failed", 500, "Gagal mengirim email");
    }
});
exports.sendMail = sendMail;
const sendUserCredential = (username, pw, to) => __awaiter(void 0, void 0, void 0, function* () {
    const htmlContent = `
  <div style="font-family: Arial, Helvetica, sans-serif; background:#f4f6f8; padding:30px;">
  <div style="max-width:480px; margin:auto; background:#ffffff; border-radius:8px; 
              box-shadow:0 4px 12px rgba(0,0,0,0.08); overflow:hidden;">

    <div style="background:#912323; padding:16px; text-align:center;">
      <span style="color:#ffffff; font-size:18px; font-weight:600;">
        Account Information
      </span>
    </div>

    <div style="padding:24px; color:#333333; font-size:14px; line-height:1.6;">
      <p style="margin-top:0;">
        Your account has been successfully created. Below are your login details:
      </p>

      <div style="background:#fafafa; border:1px solid #eaeaea; border-radius:6px; padding:16px; margin:18px 0;">
        <p style="margin:6px 0;"><strong>Username:</strong> ${username}</p>
        <p style="margin:6px 0;"><strong>Password:</strong> ${pw}</p>
      </div>

      <p style="margin-bottom:0;">
        Please keep your credentials secure and do not share them with anyone.
      </p>
    </div>

    <div style="background:#f7f7f7; text-align:center; padding:12px; font-size:12px; color:#777;">
      System Notification
    </div>

  </div>
</div>
    `;
    return (0, exports.sendMail)(to, "Informasi Login Akun Anda", htmlContent);
});
exports.sendUserCredential = sendUserCredential;
