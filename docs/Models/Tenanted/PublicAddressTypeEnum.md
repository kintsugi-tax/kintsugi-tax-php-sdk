# PublicAddressTypeEnum

Which party or location each address on the transaction represents.

Tax jurisdiction usually follows ``SHIP_TO`` (or ``BILL_TO`` when there is
no ship-to). Include ``SHIP_FROM`` / ``BILL_FROM`` for origin-based rules
such as exports and reverse charge.


## Values

| Name       | Value      |
| ---------- | ---------- |
| `BillTo`   | BILL_TO    |
| `ShipTo`   | SHIP_TO    |
| `ShipFrom` | SHIP_FROM  |
| `BillFrom` | BILL_FROM  |