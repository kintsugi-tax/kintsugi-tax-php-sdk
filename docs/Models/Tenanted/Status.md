# Status

Lifecycle state of the credit note. Send `CANCELLED` to reverse it without deleting it; amounts and lines are otherwise unaffected. Omit to keep the current status; it does NOT default to `COMMITTED`.


## Values

| Name        | Value       |
| ----------- | ----------- |
| `Pending`   | PENDING     |
| `Committed` | COMMITTED   |
| `Cancelled` | CANCELLED   |