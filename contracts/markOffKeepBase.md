# shared/markOffKeepBase.js (stub; the real one has the same exports)
- `NOT_OWED_STATUSES: string[]` - a part with one of these statuses owes nothing.
- `isSupplierRow(part) -> boolean` - the part, as given, is a purchase from a supplier. A part with no supplier and no PO
  number that carries one of the marks below is NOT one.
  Marks: `noRfpNeeded === true`; `status === 'RUNNING_OUTSOURCING_CONTRACT'`; `isOutsourcingRequest === true`;
  a non-blank `contractNumber`.
- Sample: `isSupplierRow({source:'PROCUREMENT', status:'ORDERED', noRfpNeeded:true}) === false`;
  with `noRfpNeeded:false` (or absent) it is `true`.
