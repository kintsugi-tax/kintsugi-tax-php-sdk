# TransactionArchiveResult

Confirmation that a transaction was archived.


## Fields

| Field                                                     | Type                                                      | Required                                                  | Description                                               |
| --------------------------------------------------------- | --------------------------------------------------------- | --------------------------------------------------------- | --------------------------------------------------------- |
| `id`                                                      | *string*                                                  | :heavy_check_mark:                                        | Id of the transaction that was archived.                  |
| `archived`                                                | *?bool*                                                   | :heavy_minus_sign:                                        | Always `true`. Archiving is one-way and cannot be undone. |