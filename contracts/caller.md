# Who calls markOffRefusal (the caller is not part of this slice)
`markOffRefusal(order, nextItems) -> null | { error: string, errorAr: string }`
- `order`: the STORED record: `{ id, internalOrderNumber?, customerReferenceNumber?, status, items: [ { id, components: [part] } ] }`.
- `nextItems`: the `items` array of the save request, exactly as the server is about to store it. It comes from a client:
  any value may be missing or of the wrong type (items or components not an array, null entries, objects where text is
  expected). The function must never throw.
- A part: `{ id, description, quantity, unitCost, taxPercent, source, status, poNumber, supplierId, supplierName,
  noRfpNeeded, isOutsourcingRequest, contractNumber }`, all optional. Ids are unique in normal data.
- A non-null result is answered with HTTP 400 and nothing is stored. The function must not modify its arguments.
- Earlier steps of the caller sometimes put removed marks back on the sent parts before this call; a part whose marks are
  present again is simply a part that did not lose them.
