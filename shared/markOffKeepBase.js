// STUB of the payables rules this module reads. Do not change this file. See contracts/markOffKeepBase.md.
export const NOT_OWED_STATUSES = ['CANCELLED', 'NEW', 'PENDING_OFFER', 'RFP_SENT', 'AWARDED'];

const filled = (v) => (typeof v === 'string' ? v.trim() !== '' : typeof v === 'number' && Number.isFinite(v));
const boughtRow = (part) => part.source === 'PROCUREMENT' || (part.source === 'CONSUMED' && Boolean(part.poNumber));
const isStockEntry = (part) => Boolean(part.allocatedFromStockOrderId);
const isSupplierlessOutsourcing = (part) => part.source !== 'STOCK'
    && !filled(part.supplierId) && !filled(part.supplierName) && !filled(part.poNumber)
    && (part.noRfpNeeded === true || part.status === 'RUNNING_OUTSOURCING_CONTRACT'
        || part.isOutsourcingRequest === true || filled(part.contractNumber));

// true when this part, as given, counts as a purchase from a supplier (money, if its status is an owed one)
export const isSupplierRow = (part) => Boolean(part) && typeof part === 'object'
    && boughtRow(part) && !isStockEntry(part) && !isSupplierlessOutsourcing(part);
