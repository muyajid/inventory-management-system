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
exports.getUnit = exports.updateUnit = exports.updateItemAvalible = exports.createUnit = exports.updateItem = exports.getItem = exports.getItems = exports.createItem = exports.patchLocation = exports.updateCategory = exports.getLocations = exports.getCategorys = exports.createLocation = exports.createCategory = void 0;
const async_handler_exception_1 = require("../exceptions/async-handler.exception");
const error_exception_1 = require("../exceptions/error.exception");
const item_service_1 = require("../services/inventory/item.service");
const unit_service_1 = require("../services/inventory/unit.service");
const auth_util_1 = require("../utils/auth.util");
const category_service_1 = require("../services/inventory/category.service");
const location_service_1 = require("../services/inventory/location.service");
exports.createCategory = (0, async_handler_exception_1.asyncHandler)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { categoryName } = req.body;
    const result = yield (0, category_service_1.addNewCategory)(categoryName);
    return res.status(201).json({
        status: "success",
        statusCode: 200,
        message: "Berhasil menambah category",
        data: result,
    });
}));
exports.createLocation = (0, async_handler_exception_1.asyncHandler)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { locationName } = req.body;
    const result = yield (0, location_service_1.addNewLocation)(locationName);
    return res.status(201).json({
        status: "success",
        statusCode: 200,
        message: "Berhasil menambah location",
        data: result,
    });
}));
exports.getCategorys = (0, async_handler_exception_1.asyncHandler)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield (0, category_service_1.getAllCategory)();
    return res.status(200).json({
        status: "success",
        statusCode: 200,
        message: "Berhasil mengambil data category",
        data: result,
    });
}));
exports.getLocations = (0, async_handler_exception_1.asyncHandler)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield (0, location_service_1.getAllLocation)();
    return res.status(200).json({
        status: "success",
        statusCode: 200,
        message: "Berhasil mengambil data lokasi",
        data: result,
    });
}));
exports.updateCategory = (0, async_handler_exception_1.asyncHandler)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    const payload = {
        id: encodeURIComponent((_a = req.params) === null || _a === void 0 ? void 0 : _a.categoryId),
        categoryName: req.body.categoryName,
    };
    const result = yield (0, category_service_1.updateCategoryById)(payload);
    return res.status(200).json({
        status: "success",
        statusCode: 200,
        message: "Category berhasil diupdate",
        data: result,
    });
}));
exports.patchLocation = (0, async_handler_exception_1.asyncHandler)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b, _c;
    const payload = {
        id: encodeURIComponent((_a = req.params) === null || _a === void 0 ? void 0 : _a.locationId),
        locationName: (_b = req.body) === null || _b === void 0 ? void 0 : _b.locationName,
        isActive: (_c = req.body) === null || _c === void 0 ? void 0 : _c.isActive,
    };
    const result = yield (0, location_service_1.patchLocationById)(payload);
    return res.status(200).json({
        status: "success",
        statusCode: 200,
        message: "Location berhasil di perbarui",
        data: result,
    });
}));
exports.createItem = (0, async_handler_exception_1.asyncHandler)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const file = req.file;
    if (!file || !file.buffer)
        throw (0, error_exception_1.createError)("failed", 400, "File image wajib diupload");
    const payload = Object.assign(Object.assign({}, req.body), { image: file.buffer });
    const result = yield (0, item_service_1.addNewItem)(payload);
    return res.status(201).json({
        status: "success",
        statusCode: 201,
        message: `Berhasil menambah ${result.name}`,
        data: result,
    });
}));
exports.getItems = (0, async_handler_exception_1.asyncHandler)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { role } = (0, auth_util_1.getUserFromJWT)(req);
    const result = yield (0, item_service_1.getAllItem)(role);
    return res.status(200).json({
        status: "success",
        statusCode: 200,
        message: "Berhasil mengambil data barang",
        data: result,
    });
}));
exports.getItem = (0, async_handler_exception_1.asyncHandler)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    const id = encodeURIComponent((_a = req.params) === null || _a === void 0 ? void 0 : _a.itemId);
    const result = yield (0, item_service_1.getItemById)(id);
    return res.status(200).json({
        status: "success",
        statusCode: 200,
        message: `Berhasil mengambil data ${result.name}`,
        data: result,
    });
}));
exports.updateItem = (0, async_handler_exception_1.asyncHandler)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b;
    const id = encodeURIComponent((_a = req.params) === null || _a === void 0 ? void 0 : _a.itemId);
    if (!req.body && !req.file) {
        throw (0, error_exception_1.createError)("failed", 400, "Tida ada data yang bisa di update");
    }
    const payload = Object.assign(Object.assign({}, req.body), { image: (_b = req.file) === null || _b === void 0 ? void 0 : _b.buffer });
    const result = yield (0, item_service_1.updateItemById)(id, payload);
    return res.status(200).json({
        status: "success",
        statusCode: 200,
        message: "Berhasil memperbarui barang",
        data: result,
    });
}));
exports.createUnit = (0, async_handler_exception_1.asyncHandler)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    const id = encodeURIComponent((_a = req.params) === null || _a === void 0 ? void 0 : _a.itemId);
    const result = yield (0, unit_service_1.addNewUnit)(id);
    return res.status(200).json({
        status: "success",
        statusCode: 200,
        message: "Berhasil menambah unit baru",
        data: result,
    });
}));
exports.updateItemAvalible = (0, async_handler_exception_1.asyncHandler)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const payload = {
        itemId: encodeURIComponent(req.params.itemId),
        isAvalible: req.body.isAvalible,
    };
    const result = yield (0, item_service_1.putItemAvabilityById)(payload);
    return res.status(200).json({
        status: "success",
        statusCode: 200,
        message: `Barang berhasil di ${result.isAvalible ? "aktifkan" : "non aktifkan"}`,
        data: result,
    });
}));
exports.updateUnit = (0, async_handler_exception_1.asyncHandler)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b;
    const payload = {
        id: encodeURIComponent((_a = req.params) === null || _a === void 0 ? void 0 : _a.unitId),
        status: (_b = req.body) === null || _b === void 0 ? void 0 : _b.status,
    };
    const result = yield (0, unit_service_1.updateUnitById)(payload);
    return res.status(200).json({
        status: "success",
        statusCode: 200,
        message: "Status unit berhasil di update",
        data: result,
    });
}));
exports.getUnit = (0, async_handler_exception_1.asyncHandler)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    const unitId = encodeURIComponent((_a = req.params) === null || _a === void 0 ? void 0 : _a.unitId);
    const result = yield (0, unit_service_1.getUnitSchedule)(unitId);
    return res.status(200).json({
        status: "success",
        statusCode: 200,
        message: "Berhasil mengambil data schedule unit",
        data: result,
    });
}));
