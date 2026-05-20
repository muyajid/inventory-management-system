"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getUnitStatus = exports.generateUnits = exports.mapItemDetailToResponse = exports.makeUnitCode = exports.makeItemCode = void 0;
const makeItemCode = (itemName) => {
    const itemFirstChar = itemName.slice(0, 3).toUpperCase();
    const randNumber = Math.floor(100 + Math.random() * 900);
    return `INV-${itemFirstChar}-${randNumber}`;
};
exports.makeItemCode = makeItemCode;
const makeUnitCode = (itemCode, iteration) => {
    return `${itemCode}-${iteration}`;
};
exports.makeUnitCode = makeUnitCode;
const mapItemDetailToResponse = (item) => {
    return {
        id: item.id,
        itemCode: item.itemCode,
        name: item.name,
        description: item.description,
        location: item.location,
        category: item.category,
        image: item.image,
        isAvalible: item.isAvalible,
        totalUnit: item._count.Items_Units,
        unit: item.Items_Units.map((unit) => ({
            id: unit.id,
            itemUnitCode: unit.itemUnitCode,
            status: (0, exports.getUnitStatus)(unit),
        })),
    };
};
exports.mapItemDetailToResponse = mapItemDetailToResponse;
const generateUnits = (itemId, itemCode, length) => {
    return Array.from({ length }).map((_, i) => ({
        itemId,
        itemUnitCode: (0, exports.makeUnitCode)(itemCode, i + 1),
        sequence: i + 1,
    }));
};
exports.generateUnits = generateUnits;
const getUnitStatus = (unit) => {
    if (unit.isAvalible != true) {
        return "tidak tersedia";
    }
    return unit.status;
};
exports.getUnitStatus = getUnitStatus;
