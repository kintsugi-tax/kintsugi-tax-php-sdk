# PublicAddressStatusEnum

Whether an address has been validated.

An unvalidated address can resolve to the wrong jurisdiction, so this is worth
checking before treating the tax on a transaction as final.


## Values

| Name                | Value               |
| ------------------- | ------------------- |
| `Unverified`        | UNVERIFIED          |
| `Invalid`           | INVALID             |
| `PartiallyVerified` | PARTIALLY_VERIFIED  |
| `Verified`          | VERIFIED            |
| `Unverifiable`      | UNVERIFIABLE        |
| `Blank`             | BLANK               |