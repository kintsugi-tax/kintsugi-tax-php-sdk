# PublicTransactionStatusEnum

Settlement state of the transaction.

Only ``COMMITTED`` rows count toward filed liability. ``PENDING`` may still
change; refund and cancelled states net against the original sale.


## Values

| Name                | Value               |
| ------------------- | ------------------- |
| `Pending`           | PENDING             |
| `Committed`         | COMMITTED           |
| `Cancelled`         | CANCELLED           |
| `FullyRefunded`     | FULLY_REFUNDED      |
| `PartiallyRefunded` | PARTIALLY_REFUNDED  |
| `Invalid`           | INVALID             |