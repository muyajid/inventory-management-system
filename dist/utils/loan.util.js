"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.mapLoanDetail = exports.getLoanStatus = exports.formatDate = void 0;
exports.makeLoanCode = makeLoanCode;
function makeLoanCode() {
    const now = new Date();
    const dateString = `${now.getFullYear()}` +
        `${String(now.getMonth() + 1).padStart(2, "0")}` +
        `${String(now.getDate()).padStart(2, "0")}`;
    const randomNumber = String(Math.floor(1000 + Math.random() * 9000));
    return `#PJ-${dateString}-${randomNumber}`;
}
const formatDate = (dateInput) => {
    const date = new Date(dateInput);
    if (isNaN(date.getTime())) {
        return "Invalid date";
    }
    return date.toLocaleString("id-ID", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });
};
exports.formatDate = formatDate;
const getLoanStatus = (loan) => {
    const now = new Date();
    if (loan.status == "dipinjam" && now > loan.returnDate) {
        return "terlambat";
    }
    return loan.status;
};
exports.getLoanStatus = getLoanStatus;
const mapLoanDetail = (loan, role) => {
    var _a, _b;
    const actualReturnDate = loan.actualRetunDate;
    const base = {
        id: loan.id,
        status: (0, exports.getLoanStatus)({ status: loan.status, returnDate: loan.returnDate }),
        loanCode: loan.loanCode,
        borrowedDate: (0, exports.formatDate)(loan.borrowedDate),
        returnDate: (0, exports.formatDate)(loan.returnDate),
        actualReturnDate: actualReturnDate ? (0, exports.formatDate)(actualReturnDate) : "-",
        unit: {
            id: loan.unit.id,
            itemUnitCode: loan.unit.itemUnitCode,
            status: loan.unit.status,
            item: {
                name: loan.unit.item.name,
                location: loan.unit.item.location.locationName,
                image: (_b = (_a = loan.unit.item.image) === null || _a === void 0 ? void 0 : _a.imageUrl) !== null && _b !== void 0 ? _b : null,
            },
        },
    };
    if (role === "admin") {
        return Object.assign(Object.assign({}, base), { user: loan.user, purpose: loan.purpose });
    }
    return base;
};
exports.mapLoanDetail = mapLoanDetail;
