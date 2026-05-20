"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv_1 = require("dotenv");
const express_1 = __importDefault(require("express"));
const logger_config_1 = __importDefault(require("./configs/logger.config"));
const error_handler_exception_1 = require("./exceptions/error-handler.exception");
const v1_route_1 = __importDefault(require("./routes/v1.route"));
const shutdown_util_1 = require("./utils/shutdown.util");
(0, dotenv_1.configDotenv)();
const app = (0, express_1.default)();
app.use(express_1.default.json());
app.use((req, _, next) => {
    logger_config_1.default.info(`${req.method} ${req.url} at ${new Date().toLocaleString()}`);
    next();
});
app.use("/images", express_1.default.static(`${process.cwd()}/public/images`));
app.get("/health", (_, res) => {
    res.status(200).json({
        status: "success",
        statusCode: 200,
        message: "Api is running",
    });
});
app.use("/api/v1", v1_route_1.default);
app.use(error_handler_exception_1.errorHandler);
const port = Number(process.env.PORT) || 3000;
const server = app.listen(port, () => {
    console.info(`Server is running on port ${port}`);
});
(0, shutdown_util_1.gracefulShutdown)(server);
