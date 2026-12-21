# PublicCustomerAddressStatusEnum

Whether the customer's address has been validated.

An unverified or invalid address can resolve to the wrong jurisdiction, so
check this before treating tax on the customer as final.


## Values

| Name                | Value               |
| ------------------- | ------------------- |
| `Unverified`        | UNVERIFIED          |
| `Invalid`           | INVALID             |
| `PartiallyVerified` | PARTIALLY_VERIFIED  |
| `Verified`          | VERIFIED            |
| `Unverifiable`      | UNVERIFIABLE        |
| `Blank`             | BLANK               |