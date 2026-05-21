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
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.putItemAvabilityById = exports.updateItemById = exports.getItemById = exports.getAllItem = exports.addNewItem = void 0;
const logger_config_1 = __importDefault(require("../../configs/logger.config"));
const prisma_client_config_1 = __importDefault(require("../../configs/prisma-client.config"));
const error_exception_1 = require("../../exceptions/error.exception");
const inventory_util_1 = require("../../utils/inventory.util");
const image_service_1 = require("../image.service");
const addNewItem = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { name, description, categoryId, locationId, initialStock } = payload;
        const [category, location] = yield Promise.all([
            prisma_client_config_1.default.category.findUnique({ where: { id: categoryId } }),
            prisma_client_config_1.default.location.findUnique({ where: { id: locationId } }),
        ]);
        if (!category)
            throw (0, error_exception_1.createError)("failed", 404, "Category tidak ditemukan");
        if (!location)
            throw (0, error_exception_1.createError)("failed", 404, "Location tidak ditemukan");
        const imageUrl = yield (0, image_service_1.createImage)(payload.image);
        const itemCode = (0, inventory_util_1.makeItemCode)(name);
        const item = yield prisma_client_config_1.default.$transaction((tx) => __awaiter(void 0, void 0, void 0, function* () {
            const imageRecord = yield tx.image.create({
                data: { imageUrl },
            });
            const createdItem = yield tx.item.create({
                data: {
                    itemCode,
                    name,
                    description,
                    categoryId,
                    locationId,
                    imageId: imageRecord.id,
                },
                select: {
                    id: true,
                    itemCode: true,
                    name: true,
                    description: true,
                    isAvalible: true,
                    category: { select: { id: true, categoryName: true } },
                    location: { select: { id: true, locationName: true } },
                    image: { select: { imageUrl: true } },
                },
            });
            const units = (0, inventory_util_1.generateUnits)(createdItem.id, itemCode, initialStock);
            yield tx.items_Units.createMany({ data: units });
            return createdItem;
        }));
        return item;
    }
    catch (err) {
        logger_config_1.default.error(`addNewItem service error ${err.message}`);
        throw err;
    }
});
exports.addNewItem = addNewItem;
const getAllItem = (role) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const items = yield prisma_client_config_1.default.item.findMany({
            where: Object.assign({}, (role !== "admin" && { isAvalible: true })),
            select: {
                id: true,
                itemCode: true,
                name: true,
                description: true,
                isAvalible: true,
                _count: { select: { Items_Units: true } },
                category: { select: { id: true, categoryName: true } },
                location: { select: { id: true, locationName: true } },
                image: { select: { imageUrl: true } },
            },
            orderBy: {
                created_at: "desc",
            },
        });
        return items.map((i) => ({
            id: i.id,
            itemCode: i.itemCode,
            name: i.name,
            description: i.description,
            isAvalible: i.isAvalible,
            category: i.category,
            location: i.location,
            image: i.image,
            avalibleUnit: i._count.Items_Units,
        }));
    }
    catch (err) {
        logger_config_1.default.error(`getAllItem service error: ${err.message}`);
        throw err;
    }
});
exports.getAllItem = getAllItem;
const getItemById = (id) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const isItemExist = yield prisma_client_config_1.default.item.findFirst({
            where: { id },
            select: {
                id: true,
                itemCode: true,
                name: true,
                description: true,
                location: { select: { id: true, locationName: true } },
                category: { select: { id: true, categoryName: true } },
                image: { select: { imageUrl: true } },
                isAvalible: true,
                Items_Units: {
                    select: {
                        id: true,
                        itemUnitCode: true,
                        status: true,
                        isAvalible: true,
                    },
                    orderBy: {
                        itemUnitCode: 'asc'
                    },
                },
                _count: { select: { Items_Units: true } },
            },
        });
        if (!isItemExist)
            throw (0, error_exception_1.createError)("failed", 404, "Barang tidak ditemukan");
        console.log(isItemExist);
        return (0, inventory_util_1.mapItemDetailToResponse)(isItemExist);
    }
    catch (err) {
        logger_config_1.default.error(`getItemById service error: ${err.message}`);
        throw err;
    }
});
exports.getItemById = getItemById;
const updateItemById = (id, payload) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const isItemExist = yield prisma_client_config_1.default.item.findUnique({
            where: { id },
            include: { image: true },
        });
        if (!isItemExist)
            throw (0, error_exception_1.createError)("failed", 404, "Barang tidak ditemukan");
        const { image } = payload, other = __rest(payload, ["image"]);
        if (image && image != undefined) {
            const updatedImage = yield (0, image_service_1.updateImage)(isItemExist.image.imageUrl, image);
            yield prisma_client_config_1.default.image.update({
                where: { id: isItemExist.image.id },
                data: {
                    imageUrl: updatedImage,
                },
            });
        }
        let updatedItem;
        const selectedData = {
            id: true,
            itemCode: true,
            name: true,
            description: true,
            isAvalible: true,
            category: { select: { id: true, categoryName: true } },
            location: { select: { id: true, locationName: true } },
            image: { select: { id: true, imageUrl: true } },
        };
        if (Object.keys(other).length > 0) {
            updatedItem = yield prisma_client_config_1.default.item.update({
                where: { id },
                data: other,
                select: selectedData,
            });
        }
        else {
            updatedItem = yield prisma_client_config_1.default.item.findFirst({
                where: { id },
                select: selectedData,
            });
        }
        return updatedItem;
    }
    catch (err) {
        logger_config_1.default.error(`updateItemById service error: ${err.message}`);
        throw err;
    }
});
exports.updateItemById = updateItemById;
const putItemAvabilityById = (py) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const isItemExist = yield prisma_client_config_1.default.item.findUnique({
            where: { id: py.itemId, },
            include: { Items_Units: true },
        });
        if (!isItemExist)
            throw (0, error_exception_1.createError)("failed", 404, "Barang tidak ditemukan");
        const isUnitBorrowed = yield prisma_client_config_1.default.loan.count({
            where: {
                status: {
                    in: ['dipinjam', 'pending']
                },
                unit: {
                    itemId: py.itemId
                }
            }
        });
        if (isUnitBorrowed > 0) {
            throw (0, error_exception_1.createError)("failed", 400, "Masih ada unit barang yang dipinjam");
        }
        return yield prisma_client_config_1.default.$transaction((tx) => __awaiter(void 0, void 0, void 0, function* () {
            yield prisma_client_config_1.default.items_Units.updateMany({
                where: { itemId: py.itemId },
                data: {
                    isAvalible: py.isAvalible,
                },
            });
            return prisma_client_config_1.default.item.update({
                where: { id: py.itemId },
                data: { isAvalible: py.isAvalible },
                select: { id: true, isAvalible: true, updated_at: true },
            });
        }));
    }
    catch (err) {
        logger_config_1.default.error(`putItemAvabilityById service error: ${err.message}`);
        throw err;
    }
});
exports.putItemAvabilityById = putItemAvabilityById;
