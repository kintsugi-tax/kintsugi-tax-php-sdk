# TransactionTotals

Transaction counts summed across a nexus's measurement windows.


## Fields

| Field                                            | Type                                             | Required                                         | Description                                      |
| ------------------------------------------------ | ------------------------------------------------ | ------------------------------------------------ | ------------------------------------------------ |
| `total`                                          | *int*                                            | :heavy_check_mark:                               | Transactions in the summed windows.              |
| `included`                                       | *int*                                            | :heavy_check_mark:                               | Of those, the ones counted toward the threshold. |
| `exempted`                                       | *int*                                            | :heavy_check_mark:                               | Of those, the ones exempted from the threshold.  |
| `marketplace`                                    | *int*                                            | :heavy_check_mark:                               | Of those, the ones facilitated by a marketplace. |