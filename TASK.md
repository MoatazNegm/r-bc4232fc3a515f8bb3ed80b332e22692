# Task: a whole-record save must not turn a mark off and make money owed with no purchase order

## Today
A stored part with no supplier and no PO number, status `ORDERED`, marked `noRfpNeeded: true`, owes nothing. A save of the
whole record that sends it back with the mark off (`false`, or the field left out) is accepted, and the part's amount
becomes owed to a supplier with no purchase order. Other ways of changing a part already refuse this.

## Do
Write `markOffRefusal(order, nextItems)` in `shared/markOffKeep.js` (see `contracts/`). Change nothing in the stub.

A sent part is **open** when its status is defined and not in `NOT_OWED_STATUSES`, its `poNumber` is blank, and
`isSupplierRow` says yes. Return `{ error, errorAr }` when the save makes a part open **by removing one of its marks**:
- a stored part that carries a mark and is not open is sent back open, and at least one mark it had is gone
  (`noRfpNeeded` no longer `true`; `isOutsourcingRequest` no longer `true`; `contractNumber` now blank; status no longer
  `RUNNING_OUTSOURCING_CONTRACT`);
- this covers clearing any of the four marks, also when the same save changes other fields of the part (for example adds a
  supplier), and a part moved to another line of the same record;
- pair stored and sent parts by id across all lines. If ids repeat or are missing, parts with the same id (or none) form
  one group, and a group must not end up with more open parts that lack a mark than it had open parts.

Return `null` for everything else, in particular:
- the mark is turned off but the part is not open afterwards (status `NEW` or another not-owed one, a PO number present,
  not a bought part);
- another mark remains, so the part is still not a supplier row;
- the stored part was already open, or carried no mark, or the save keeps all its marks;
- parts that exist only in the save (new ids) or only in the stored record (those are judged elsewhere).

`error` (English) names the record (`internalOrderNumber`, else `customerReferenceNumber`, else `id`) and the part
(`description`, else `id`), says the part has no supplier purchase order so the mark cannot be removed, and ends
"Nothing was changed." `errorAr` says the same in Arabic. Never throw, never modify the arguments.

## Deliver
- `shared/markOffKeep.js`.
- Tests in `test/markOffKeep.test.js`, and a test sheet `test/markOffKeep.sheet.md` with at least 5 different scenarios
  (normal refusal, each mark cleared, allowed changes, bad input), each with its input and expected result. Made-up data only.

## Done when
`npm test` passes and the master's hidden tests pass.
